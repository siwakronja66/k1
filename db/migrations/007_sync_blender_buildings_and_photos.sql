-- 007: Sync buildings dimensions/coordinates with Blender campus GLBs & clean up photos table

UPDATE buildings
SET width = 56.00, depth = 24.00, center_x = -13.40, center_z = -14.80, rot_y = 0.0000
WHERE id = '2F';

UPDATE buildings
SET width = 38.00, depth = 16.00, center_x = -22.60, center_z = -39.00, rot_y = 0.0000
WHERE id = '4F';

UPDATE buildings
SET width = 28.00, depth = 17.00, center_x = 14.50, center_z = -47.00, rot_y = 0.0000
WHERE id = 'TTM';

DELETE FROM photos WHERE photo_key = '__custom__';

INSERT INTO photos (photo_key, title, title_en, category, file_name, room_id, spot_index)
VALUES ('dr-narong', 'นพ.ณรงค์ จันทร์แก้ว (นพ.สสจ.มุกดาหาร)', 'Dr. Narong Chankaeo', 'personnel', 'dr-Narong3.png', 'R221', NULL)
ON DUPLICATE KEY UPDATE
    title = VALUES(title),
    title_en = VALUES(title_en),
    category = VALUES(category),
    file_name = VALUES(file_name),
    room_id = VALUES(room_id);

UPDATE photos SET room_id = 'R223' WHERE photo_key = 'spot_3';
UPDATE photos SET room_id = 'R411' WHERE photo_key = 'spot_6';
UPDATE photos SET room_id = 'R214' WHERE photo_key = 'spot_10';

UPDATE data_version SET version = version + 1 WHERE id = 1;
