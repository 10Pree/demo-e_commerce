CREATE OR replace view v_product_sale_price AS 
select d.products_id, min(greatest(
	CASE d.discount_type
		WHEN 'percent' THEN ROUND(p.p_price * (1 - d.discount_value / 100), 2)
        ELSE p.p_price - d.discount_value END,0)) AS sale_price
FROM products_discounts d
JOIN products p ON d.products_id
WHERE d.is_active = 1
	AND (d.starts_at IS NULL OR d.starts_at <= NOW())
    AND (d.ends_at IS NULL OR d.ends_at >= NOW())
GROUP BY d.products_id