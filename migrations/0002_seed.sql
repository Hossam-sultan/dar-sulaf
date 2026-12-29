-- Dar Sulaf catalogue. Only the family bundle has a price today; the single jars stay null
-- (WhatsApp ordering) until a price is set in the admin, which is the one place to set it.

delete from products;

insert into products (id, slug, name_ar, name_en, tagline_ar, tagline_en, description_ar, description_en, weight_grams, jar_tone, price_piasters, is_active, is_featured, stock_quantity, sort_order) values
('p_clover', 'clover', 'عسل نوارة البرسيم', 'Clover Blossom Honey',
 'البرسيم', 'Clover',
 'برطمان نصف كيلو من عسل نوارة البرسيم: لونه فاتح، قوامه حريري، وطعمه حلو هادي بميل بسيط للزهور. عسل يتقدم في الفطار مع الفطير والجبنة، وفي مشروبات الشتاء الدافية.',
 'A half-kilo jar of clover blossom honey: pale gold, silky body and a gentle floral sweetness. The everyday jar on the breakfast table.',
 500, 'light', null, 1, 1, 40, 1),
('p_blackseed', 'black-seed', 'عسل حبة البركة', 'Black Seed Honey',
 'حبة البركة', 'Black seed',
 'برطمان نصف كيلو من عسل حبة البركة: لونه غامق، نكهته أعمق وأكثر حرارة من البرسيم، ورائحته مميزة. تحبه مع الجبنة القريش والخبز البلدي.',
 'A half-kilo jar of black seed honey: deep amber, a warmer and more pronounced flavour with its own unmistakable aroma.',
 500, 'dark', null, 1, 1, 30, 2),
('p_royal', 'royal-blend', 'عسل بالخلطة الملكية', 'Royal Blend Honey',
 'الخلطة الملكية', 'Royal blend',
 'برطمان نصف كيلو من العسل بالخلطة الملكية: عسل بخلطة غنية بقوام كريمي، طعمه متوازن بين الحلاوة والعمق، وملمسه مخملي على اللسان.',
 'A half-kilo jar of honey blended with royal jelly: creamy, velvet-smooth and balanced between sweetness and depth.',
 500, 'cream', null, 1, 1, 25, 3),
('p_nuts', 'nuts', 'عسل مكسرات', 'Honey with Nuts',
 'مكسرات', 'Nuts',
 'برطمان نصف كيلو من العسل المغطس بالمكسرات: لوز وبندق وكاجو كاملين في عسل غامق. يتقدم بالملعقة، أو مع الجبنة والمخبوزات.',
 'A half-kilo jar of whole almonds, hazelnuts and cashews suspended in dark honey. Spoon it, or serve it with cheese and warm bread.',
 500, 'nuts', null, 1, 1, 20, 4),
('p_family', 'family-bundle', 'باقة العيلة: ٧ برطمانات نصف كيلو', 'Family Bundle: 7 half-kilo jars',
 'سبع برطمانات، أربع نكهات', 'Seven jars, four flavours',
 'باقة العيلة: برطمانين عسل نوارة البرسيم + برطمانين عسل حبة البركة + برطمانين عسل بالخلطة الملكية + برطمان عسل مكسرات. كل برطمان نصف كيلو، يعني ٣.٥ كيلو عسل في الباقة.',
 'Seven half-kilo jars: two clover, two black seed, two royal blend and one with nuts. Three and a half kilos of honey in one box.',
 3500, 'bundle', 69000, 1, 1, 15, 5);

insert into settings (key, value) values
('store_name_ar', 'دار سُلاف'),
('store_name_en', 'Dar Sulaf'),
('whatsapp', '01157391410'),
('whatsapp_intl', '201157391410'),
('announcement_ar', 'توصيل لكل محافظات مصر · اطلب على واتساب 01157391410'),
('announcement_en', 'Delivery across Egypt · Order on WhatsApp 01157391410'),
('shipping_piasters', '0'),
('orders_paused', '0'),
('contact_email', ''),
('instagram', ''),
('free_shipping_note_ar', 'التوصيل مجاني على كل الطلبات دلوقتي'),
('free_shipping_note_en', 'Delivery is free on every order for now');
