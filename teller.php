<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$file = __DIR__ . '/generaties.txt';
$handle = fopen($file, 'c+');

if (!$handle || !flock($handle, LOCK_EX)) {
    if ($handle) {
        fclose($handle);
    }

    http_response_code(500);
    echo json_encode(['error' => 'Tellerbestand niet toegankelijk']);
    exit;
}

rewind($handle);
$content = trim(stream_get_contents($handle));
$count = is_numeric($content) ? (int)$content : 0;

$count++;

rewind($handle);
ftruncate($handle, 0);
fwrite($handle, (string)$count);
fflush($handle);

flock($handle, LOCK_UN);
fclose($handle);

echo json_encode(['runCount' => $count]);
?>