<?php
// These are my fingerprints. This file is used by getcookie.php and webstats.php
// (maybe more).
// I 'require_once()'.

$ip = $_SERVER['REMOTE_ADDR'];
if($ip == "192.241.1332.229") $ip .= ":SERVER";
$agent = $_SERVER['HTTP_USER_AGENT'];
if(empty($agent)) $agent = "NO_AGENT";
$self = htmlentities($_SERVER['PHP_SELF']);

/*
if(!class_exists("Database")) {
  header("location: https://bartonlp.com/otherpages/NotAuthorized.php?site=BartonphillipsNet&page=$self, ip=$ip, agent=$agent");
}
*/

return [
        '62bcf76f05d5c4f766d9e80ae58d2aaf' => "HP",      // my HpEnvy
        'c9cdbe7543e4bcc21be93a8329652223' => "Pixel9",  // my phone
        '59e64000697ffc9ef2c4652e7361236d' => "i14",     // my iPhone
        'e4e1a1ded6fa497d5375479a69c64758' => "SAMa10e", // my Phone (android)
        '083f355e8f14ce4479ab8982bb758dc1' => "BonnieWindows",
        '3a189795dcd46d0c7e85e9b9cc9356c3' => "TAB",     // My old tablet
        '4a8227bb328189ca7d017e12dc6e45f6' => "BiPhone", // bonnie's iPhone
        //'' => "NewTable", // My new tablet
        //'' => "AcerSpinUbuntu",    // Acer Spin 3 Ubuntu
       ];

