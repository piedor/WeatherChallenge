<?php
    include 'utils/db_connection.php';
    include 'utils/check_session.php';
    header('Content-Type: application/json');

    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['endpoint'], $data['p256dh'], $data['auth'])) {
        echo json_encode(['error' => 'Dati mancanti']);
        exit;
    }

    $stmt = $__con->prepare("INSERT INTO push_subscriptions (user_id, endpoint, p256dh, auth) 
                              VALUES (?, ?, ?, ?)
                              ON DUPLICATE KEY UPDATE 
                                p256dh = VALUES(p256dh), 
                                auth = VALUES(auth)");
    $stmt->bind_param("isss", $user_id, $data['endpoint'], $data['p256dh'], $data['auth']);
    $stmt->execute();

    echo json_encode(['success' => true]);
