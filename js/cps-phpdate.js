// This is a refactoring of phpdate.js. It was done by ChatCPT. It is
// an attempt to remove the Function() function.
// It lacks a loot of the original logic but does seem to work for
// limited 'types'.

'use strict';

var _tzCache = new TzCache();
function tzInfo(now) {
  return _tzCache.tzInfo(now);
}

function ResultCacheRing() {
  this.cache = [];
  this.index = 0;
}
ResultCacheRing.prototype.set = function(format, dt, result) {
  this.cache[this.index] = { fmt: format, ts: dt.getTime(), gmt: dt.isGmt, res: result };
  this.index = (this.index + 1) % 10;
};
ResultCacheRing.prototype.get = function(format, dt) {
  return this.cache.find(item => item && item.ts === dt.getTime() && item.fmt === format && item.gmt === dt.isGmt)?.res || "";
};

var _cacheResults = true;
var _resultCache = new ResultCacheRing();
function phpdate(format, dt, options) {
  dt = dt ? _timestampToDt(dt) : _timestampToDt();
  if (options) _cacheResults = options.cacheResults !== undefined ? options.cacheResults : _cacheResults;
  if (_cacheResults) {
    let cachedResult = _resultCache.get(format, dt);
    if (cachedResult) return cachedResult;
  }
  let output = _phpdate(format, dt);
  if (_cacheResults) _resultCache.set(format, dt, output);
  return output;
}

var _compiledFormats = {};
function _phpdate(format, dt) {
  if (!_compiledFormats[format]) {
    _compiledFormats[format] = compileFormat(format);
  }
  return _compiledFormats[format](dt);
}

function compileFormat(format) {
  return function(now) {
    let ret = "";
    for (let i = 0; i < format.length; i++) {
      let c = format[i];
      if (actions[c]) {
        ret += actions[c](now);
      } else {
        if (c === '\\' && i + 1 < format.length) c = format[++i];
        ret += c;
      }
    }
    return ret;
  };
}

var actions = {
  d: now => pad2(now.getDate()),
  D: now => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][now.getDay()],
  j: now => now.getDate(),
  l: now => ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][now.getDay()],
  h: now => pad2(hour1to12(now)),
  N: now => iso8601day(now.getDay()),
  w: now => now.getDay(),
  Y: now => now.getFullYear(),
  y: now => pad2(now.getFullYear() % 100),
  m: now => pad2(now.getMonth() + 1),
  H: now => pad2(now.getHours()),
  i: now => pad2(now.getMinutes()),
  s: now => pad2(now.getSeconds()),
  U: now => Math.floor(now.getTime() / 1000)
};

function hour1to12(now) {
  let hour = now.getHours() % 12;
  return hour === 0 ? 12 : hour;
}

function iso8601day(dayOfWeek) {
  return dayOfWeek > 0 ? dayOfWeek : 7;
}

function pad2(number) {
  return number >= 10 ? number.toString() : "0" + number;
}

function _timestampToDt(timestamp) {
  return timestamp ? new Date(timestamp) : new Date();
}

function TzCache() {
  this.cache = {};
  this.count = 0;
}
TzCache.prototype.tzInfo = function(now) {
  let offset = now.getTimezoneOffset();
  let isDst = offset !== new Date(now.getFullYear(), 0, 1).getTimezoneOffset();
  let tzMap = {
    '0-0': ['GMT', 'GMT', 'UTC'],
    '300-240': ['EST', 'EDT', 'US/Eastern'],
    '360-300': ['CST', 'CDT', 'US/Central'],
    '420-360': ['MST', 'MDT', 'US/Mountain'],
    '480-420': ['PST', 'PDT', 'US/Pacific']
  };
  let tzKey = `${offset}-${isDst ? offset - 60 : offset}`;
  let tzInfo = tzMap[tzKey] || ['???', '???', 'Unknown'];
  return {
    offs: offset,
    isDst: isDst ? 1 : 0,
    tz: tzInfo[isDst ? 1 : 0],
    tzname: tzInfo[2]
  };
};
