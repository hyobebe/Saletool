const allVouchers = [
    {
        "name": "Zema Beauty & more: Cắt da + Sơn Gel trơn chỉ với 88K",
        "description": "Thời trang & Làm đẹp",
        "points": 0,
        "type": "Mass",
        "icon": "💅"
    },
    {
        "name": "Zema Beauty & more - Miễn phí 1 trong 5 dịch vụ",
        "description": "Thời trang & Làm đẹp",
        "points": 0,
        "type": "Mass",
        "icon": "💅"
    },
    {
        "name": "Zema Beauty & more: Giảm giá 1 Triệu Đồng cho hóa đơn dịch vụ SPA từ 3 Triệu Đồng trở lên",
        "description": "Thời trang & Làm đẹp",
        "points": 0,
        "type": "Mass",
        "icon": "💅"
    },
    {
        "name": "UNCLE LU - Giảm 15% trên tổng hoá đơn.",
        "description": "Ăn uống",
        "points": 0,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Phố Cổ",
        "description": "Ăn uống",
        "points": 9520000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Hoa Viên 10",
        "description": "Ăn uống",
        "points": 7160000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Hoa Viên 09",
        "description": "Ăn uống",
        "points": 6680000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Hoa Viên 08",
        "description": "Ăn uống",
        "points": 6200000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Hoa Viên 07",
        "description": "Ăn uống",
        "points": 4920000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Hoa Viên 06",
        "description": "Ăn uống",
        "points": 4280000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Hoa Viên 05",
        "description": "Ăn uống",
        "points": 4180000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Hoa Viên 03",
        "description": "Ăn uống",
        "points": 2360000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Hoa Viên 02",
        "description": "Ăn uống",
        "points": 1960000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Hội An Mooncake Hoa Viên 01",
        "description": "Ăn uống",
        "points": 1560000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu The Wine Box Elegance 06",
        "description": "Ăn uống",
        "points": 11880000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu The Wine Box Elegance 05",
        "description": "Ăn uống",
        "points": 7960000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Bửu Yến Cung Đình 01",
        "description": "Ăn uống",
        "points": 25200000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Bửu Yến Tâm Giao 01",
        "description": "Ăn uống",
        "points": 7920000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Bửu Yến Phú Quý 02",
        "description": "Ăn uống",
        "points": 5520000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Bửu Yến Phú Quý 01",
        "description": "Ăn uống",
        "points": 4960000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Mordan Hưng Thịnh",
        "description": "Ăn uống",
        "points": 5560000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Mordan Hưng Phúc",
        "description": "Ăn uống",
        "points": 3600000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Mordan Thịnh Vượng 05",
        "description": "Ăn uống",
        "points": 6120000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Mordan Thịnh Vượng 03",
        "description": "Ăn uống",
        "points": 4760000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Mordan Thịnh Vượng 02",
        "description": "Ăn uống",
        "points": 4080000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "E-Voucher Hộp Bánh Trung Thu Mordan Thịnh Vượng 01",
        "description": "Ăn uống",
        "points": 3080000,
        "type": "Mass",
        "icon": "🎁"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Viettel 10.000 đ",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Viettel 30.000 đ",
        "description": "Nạp Thẻ",
        "points": 300000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Viettel 20.000 đ",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Viettel 200.000 đ",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Viettel 100.000 đ",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Viettel 50.000 đ",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Viettel 500.000 đ",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Viettel 300.000 đ",
        "description": "Nạp Thẻ",
        "points": 3000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vinaphone 50.000 đ",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vinaphone 300.000 đ",
        "description": "Nạp Thẻ",
        "points": 3000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vinaphone 200.000 đ",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vinaphone 100.000 đ",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Mobifone 20.000 đ",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Mobifone 10.000 đ",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vinaphone 500.000 đ",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Mobifone 100.000 đ",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Mobifone 50.000 đ",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Mobifone 30.000 đ",
        "description": "Nạp Thẻ",
        "points": 300000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Mobifone 500.000 đ",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Mobifone 300.000 đ",
        "description": "Nạp Thẻ",
        "points": 3000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Mobifone 200.000 đ",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vietnamobile 10.000 đ",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vietnamobile 50.000 đ",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vietnamobile 20.000 đ",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vietnamobile 100.000 đ",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vietnamobile 500.000 đ",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vietnamobile 300.000 đ",
        "description": "Nạp Thẻ",
        "points": 3000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vietnamobile 200.000 đ",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ nạp Game Zing 20.000 đ",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ nạp Game Zing 10.000 đ",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ nạp Game Zing 200.000 đ",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ nạp Game Zing 100.000 đ",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ nạp Game Zing 50.000 đ",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp game Garena 50.000 đ",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp game Garena 20.000 đ",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ nạp Game Zing 500.000 đ",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp game Garena 200.000 đ",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp game Garena 100.000 đ",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp game Garena 500.000 đ",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[FPT Voucher] FPT Shop, F Studio 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "[FPT Voucher] FPT Shop, F Studio 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "💻"
    },
    {
        "name": "[FPT Voucher] FPT Shop, F Studio 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "[FPT Voucher] FPT Shop, F Studio 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "KFC - Giảm 40k cho đơn hàng từ 170k",
        "description": "Ăn uống",
        "points": 0,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "KFC - Giảm 30k cho đơn hàng từ 130k",
        "description": "Ăn uống",
        "points": 0,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Buffet chay buổi tối hơn 60 món đặc sắc tại Capella Park View",
        "description": "Ăn uống",
        "points": 2100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Tri Tuệ Việt - Giảm ngay 1.800.000 VNĐ khi đăng ký sử dụng gói \"Sinh trắc vân tay\"",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Vé xem phim Lotte Cinema - Phim 2D bất kỳ",
        "description": "Giải Trí",
        "points": 890000,
        "type": "Mass",
        "icon": "🎬"
    },
    {
        "name": "Bay thả ga cầm tay ưu đãi giảm 50K cho mọi vé bay Nội địa",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Calibee - tặng Deal giảm 80,000 vnđ cho dịch vụ Sửa chữa.",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thực Phẩm PLAZA Chiết khấu 5%/tổng giá trị đơn hàng vào thứ 6 hàng tuần + FreeShip.",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Calibee - tặng Deal giảm 60,000 vnđ cho dịch vụ Trông trẻ và Nấu ăn",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thực Phẩm PLAZA chiết khấu 3%/tổng giá trị đơn hàng + FreeShip.",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Trị thâm nách tại Viện Thẩm Mỹ Mộc Tiên",
        "description": "Thời trang & Làm đẹp",
        "points": 4389000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "10 lần triệt lông vùng nách CN tiên tiến nhất hiện nay tại Viện Thẩm Mỹ Mộc Tiên",
        "description": "Thời trang & Làm đẹp",
        "points": 2189000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "E-Coupon ưu đãi giảm 120K cho đơn hàng từ 500K tại Website Potico.vn",
        "description": "Dịch vụ",
        "points": 90000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "E-Coupon ưu đãi giảm 150K cho đơn hàng từ 650K tại Website Potico.vn",
        "description": "Dịch vụ",
        "points": 90000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "E-Coupon ưu đãi giảm 20% cho tất cả các đơn hàng tại Website Potico.vn",
        "description": "Dịch vụ",
        "points": 90000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Vé vào cổng khu vui chơi Lullaby Premium Kids Cafe & Tặng kèm 20.000VNĐ cho khách khi đặt đồ ăn",
        "description": "Giải Trí",
        "points": 1496000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Gia dụng cao cấp Elmich - Giảm 35% giá trị tổng hóa đơn",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[POPP x MSB] - Giftcard 300,000 Point",
        "description": "Nạp Thẻ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mayy Florist - Giảm 10%/tổng hóa đơn.",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "E-Coupon giảm giá 200k cho hóa đơn từ 579k tại Dodo Pizza",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "E-Coupon mua 01 Pizza hải sản Pesto 30cm tặng 01 món khai vị tại Dodo Pizza",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "E-Coupon giảm giá 100k cho hoá đơn từ 299k tại Dodo Pizza",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "E-Coupon ưu đãi tặng 01 Pizza 20cm cho hoá đơn từ 299k tại Dodo Pizza",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "ƯU ĐÃI 30 NGÀY TRẢI NGHIỆM TẬP LUYỆN TẠI CALIFORNIA",
        "description": "Thời trang & Làm đẹp",
        "points": 0,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "E-Coupon giảm giá 50% cho hoá đơn từ 300.000đ tại Machiya Vegetarian Restaurant",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "CANIFA giảm 100.000 VNĐ cho hóa đơn thanh toán từ 800.000VNĐ",
        "description": "Thời trang & Làm đẹp",
        "points": 0,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "E-Coupon giảm giá 15% cho hoá đơn từ 200.000đ tại Mr.Eco Healthy Food",
        "description": "Ăn uống",
        "points": 50000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "E-Coupon giảm giá 30% cho hoá đơn từ 250.000đ tại Mr.Eco Healthy Food",
        "description": "Ăn uống",
        "points": 50000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "E-Coupon giảm giá 50% cho hoá đơn từ 300.000đ tại Matsuri - Japanese Restaurant",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "E-Coupon giảm giá 50% cho hoá đơn từ 300.000đ tại MIYEN - Japanese Fusion Cuisine",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "E-Coupon giảm giá 200k tại Hệ thống nhà hàng Yakimono",
        "description": "Ăn uống",
        "points": 110000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "E-Coupon giảm giá 200k tại Hệ thống nhà hàng Le Monde Steak",
        "description": "Ăn uống",
        "points": 120000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "E-Coupon giảm giá 200k tại Hệ thống nhà hàng Shang Chi",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vinaphone 30.000 đ",
        "description": "Nạp Thẻ",
        "points": 300000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vinaphone 20.000 đ",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] Thẻ Nạp Vinaphone 10.000 đ",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[UrBox Voucher] 7-Eleven 550.000 đ",
        "description": "Dịch vụ",
        "points": 5500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 7-Eleven 350.000 đ",
        "description": "Dịch vụ",
        "points": 3500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Soc & Brothers 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Soc & Brothers 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Soc & Brothers 75.000 đ",
        "description": "Dịch vụ",
        "points": 750000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Soc & Brothers 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Soc & Brothers 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Soc & Brothers 350.000 đ",
        "description": "Dịch vụ",
        "points": 3500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] BRGMART - HAPROFOOD/BRGMART 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] BRGMART - HAPROFOOD/BRGMART 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] BRGMART - HAPROFOOD/BRGMART 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] BRGMART - HAPROFOOD/BRGMART 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] BRGMART - HAPROFOOD/BRGMART 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] BRGMART - HAPROFOOD/BRGMART 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mothercare 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mothercare 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mothercare 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] BRGMART - HAPROFOOD/BRGMART 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Satra Mart 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 5.000.000 đ",
        "description": "Dịch vụ",
        "points": 50000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tops Market 2.000.000 đ",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Satra Mart 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Satra Mart 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Satra Mart 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Satra Mart 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Satra Mart 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại HCM 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại HCM 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Satra Mart 2.000.000 đ",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại HCM 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại HCM 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại HCM 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại HCM 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại HCM 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SATRA Mart - Thương Xá Tax 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại HCM 2.000.000 đ",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SATRA Mart - Thương Xá Tax 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SATRA Mart - Thương Xá Tax 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SATRA Mart - Thương Xá Tax 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SATRA Mart - Thương Xá Tax 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Di Động, Điện Máy Xanh, TopZone, AVAKids 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] SATRA Mart - Thương Xá Tax 2.000.000 đ",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SATRA Mart - Thương Xá Tax 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Di Động, Điện Máy Xanh, TopZone, AVAKids 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] Bách Hóa Xanh 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bách Hóa Xanh 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 2.000.000 đ",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SatraFoods - Áp Dụng tại Cần Thơ 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MINISTOP 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MINISTOP 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MINISTOP 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MINISTOP 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MINISTOP 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] FamilyMart 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] FamilyMart 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] FamilyMart 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] FamilyMart 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] FamilyMart 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] FamilyMart 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo ăn sáng hấp dẫn kèm nước uống tại Madam Vinh Garden House",
        "description": "Ăn uống",
        "points": 990000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "E-coupon ưu đãi giảm 100K tại Madam Vinh Garden House - Áp dụng cho hóa đơn từ 500K",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "E-coupon ưu đãi giảm 50K tại Madam Vinh Garden House - Áp dụng cho hóa đơn từ 300K",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Tặng 1 combo ăn sáng kèm nước uống tại Madam Vinh Garden House - Áp dụng nhóm 03 người",
        "description": "Ăn uống",
        "points": 90000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Làm đẹp căng bóng da bằng tinh chất hoa anh đào tại Thẩm mỹ viện Ngọc Dung",
        "description": "Thời trang & Làm đẹp",
        "points": 1430000,
        "type": "Mass",
        "icon": "💄"
    },
    {
        "name": "Mua 01 tặng 01 - Dịch vụ Đưa tinh thể tế bào non trẻ hoá da tại Thẩm mỹ viện Ngọc Dung",
        "description": "Thời trang & Làm đẹp",
        "points": 1221000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "E-Coupon Tặng 01 dịch vụ làm đẹp ủ trắng nano tuyết tại Thẩm mỹ viện Ngọc Dung",
        "description": "Thời trang & Làm đẹp",
        "points": 90000,
        "type": "Mass",
        "icon": "💄"
    },
    {
        "name": "Lớp học điều chế hương và nến 1 tháng 8 buổi tại Madam Vinh",
        "description": "Giải Trí",
        "points": 39900000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Workshop học vẽ, nến thơm, hương liệu trong 3h tại Madam Vinh",
        "description": "Giải Trí",
        "points": 3900000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "E-coupon giảm 30% cho khoá học tại Madam Vinh và Tặng 01 suất ăn",
        "description": "Dịch vụ",
        "points": 90000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "E-Coupon giảm giá 30% khi mua các sản phẩm tại Hệ thống CITIGYM",
        "description": "Thời trang & Làm đẹp",
        "points": 50000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Dịch vụ tiễn khách tại Ga Quốc nội sân bay Quốc tế Cam Ranh hoặc Đà Nẵng - Gói thương gia",
        "description": "Nghỉ Dưỡng",
        "points": 7000000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Dịch vụ tiễn khách tại Ga Quốc nội sân bay Quốc tế Tân Sơn Nhất hoặc Nội Bài - Gói thương gia",
        "description": "Nghỉ Dưỡng",
        "points": 4800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Dịch vụ đón khách tại Ga Quốc nội sân bay Quốc tế Cam Ranh hoặc Đà Nẵng - Gói thương gia",
        "description": "Nghỉ Dưỡng",
        "points": 7000000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Dịch vụ đón khách tại Ga Quốc nội sân bay Quốc tế Tân Sơn Nhất hoặc Nội Bài - Gói thương gia",
        "description": "Nghỉ Dưỡng",
        "points": 4800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Dịch vụ tiễn khách tiêu chuẩn tại Ga Quốc tế sân bay Quốc tế Tân Sơn Nhất hoặc Nội Bài",
        "description": "Nghỉ Dưỡng",
        "points": 4800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Dịch vụ đón khách tiêu chuẩn tại Ga Quốc tế sân bay Quốc tế Tân Sơn Nhất hoặc Nội Bài",
        "description": "Nghỉ Dưỡng",
        "points": 4800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Dịch vụ tiễn khách tại Ga Quốc tế sân bay Quốc tế Cam Ranh hoặc Đà Nẵng - Gói thương gia",
        "description": "Nghỉ Dưỡng",
        "points": 9500000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Dịch vụ tiễn khách tại Ga Quốc tế sân bay Quốc tế Tân Sơn Nhất hoặc Nội Bài - Gói thương gia",
        "description": "Nghỉ Dưỡng",
        "points": 7900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Dịch vụ đón khách tại Ga Quốc tế sân bay Quốc tế Cam Ranh hoặc Đà Nẵng - Gói thương gia",
        "description": "Nghỉ Dưỡng",
        "points": 9500000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Dịch vụ đón khách tại Ga Quốc tế sân bay Quốc tế Tân Sơn Nhất hoặc Nội Bài - Gói thương gia",
        "description": "Nghỉ Dưỡng",
        "points": 7900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Triệt lông công nghệ Diode Laser không đau rát tại Incheon Beauty Center",
        "description": "Thời trang & Làm đẹp",
        "points": 450000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Nâng cơ Hifu trẻ hoá da 5-10 tuổi tại Incheon Beauty Center",
        "description": "Thời trang & Làm đẹp",
        "points": 1390000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Lựa chọn 01 trong 09 dịch vụ chăm sóc da chuyên sâu tại Incheon Beauty Center",
        "description": "Thời trang & Làm đẹp",
        "points": 790000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Massage body trị liệu với tinh dầu cao cấp tại Incheon Beauty Center",
        "description": "Thời trang & Làm đẹp",
        "points": 990000,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Bánh canh cua chỉ 69k tại Nhà hàng Nàng Cua",
        "description": "Ăn uống",
        "points": 759000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Combo lẩu nấm cua dành cho 2-4 người tại Nhà hàng Nàng Cua",
        "description": "Ăn uống",
        "points": 4389000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "Combo 2 người cua xốt ớt kiểu Singapore và bánh bao tại Nhà hàng Nàng Cua",
        "description": "Ăn uống",
        "points": 4290000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "E-Coupon giảm giá trị giá 200k tại Nhà hàng Nàng Cua",
        "description": "Ăn uống",
        "points": 50000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "Bánh Su Kem Bread - Giảm 5k cho đơn hàng từ 53k",
        "description": "Ăn uống",
        "points": 0,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Bánh su kem Beard Papa's Giảm 10K cho đơn hàng từ 100K",
        "description": "Ăn uống",
        "points": 0,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Bánh su kem Beard Papa's Giảm 20K cho đơn hàng từ 155K",
        "description": "Ăn uống",
        "points": 0,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Bánh su kem Beard Papa's Giảm 150K cho đơn hàng từ 1triệu",
        "description": "Ăn uống",
        "points": 0,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "E- Coupon giảm giá 300k tại nhà hàng Nabemono Wagyu Hotpot Buffet",
        "description": "Ăn uống",
        "points": 110000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "E-voucher Highlands Coffee 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Vé xem phim 2D tất cả các ngày trong tuần",
        "description": "Giải Trí",
        "points": 1200000,
        "type": "Mass",
        "icon": "🎬"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Điện Biên",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Điện Biên - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Thọ Xuân",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Thọ Xuân - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Tuy Hòa",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Tuy Hòa - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Đồng Hới",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Đồng Hới - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Chu Lai",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Chu Lai - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Pleiku",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Pleiku - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Buôn Ma Thuột",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Buôn Ma Thuột - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Phù Cát",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Phù Cát - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia Làng Sen tại Sân bay Quốc tế Vinh",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia Làng Sen tại Sân bay Quốc tế Vinh - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia Phượng Vỹ tại Sân bay Quốc tế Cát Bi",
        "description": "Nghỉ Dưỡng",
        "points": 3500000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia Phượng Vỹ tại Sân bay Quốc tế Cát Bi - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia Sông Hương tại Sân bay Quốc tế Phú Bài",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia Sông Hương tại Sân bay Quốc tế Phú Bài - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia MeKong tại Sân bay Quốc tế Cần Thơ",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia MeKong tại Sân bay Quốc tế Cần Thơ - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 1900000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Quốc tế Liên Khương",
        "description": "Nghỉ Dưỡng",
        "points": 3800000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia Hoa Sim tại Sân bay Quốc tế Phú Quốc",
        "description": "Nghỉ Dưỡng",
        "points": 4250000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia Hoa Sim tại Sân bay Quốc tế Phú Quốc - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 2100000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Côn Đảo",
        "description": "Nghỉ Dưỡng",
        "points": 4250000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ thương gia tại Sân bay Côn Đảo - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 2100000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Sakuko - Voucher 50.000VNĐ áp dụng cho đơn hàng 800.000VNĐ",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sakuko - Voucher 100.000VNĐ áp dụng cho đơn hàng 1.500.000 VNĐ",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "JO247 Lounge - Giảm 20% ẩm thực - Tối đa 100K",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "E-Coupon giảm giá 150K tại hệ thống nhà hàng Sườn Mười",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "Phiếu quà tặng Lẩu Đài Loan Băng Chuyền Shang Chi 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍲"
    },
    {
        "name": "Phiếu quà tặng Lẩu Đài Loan Băng Chuyền Shang Chi 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍲"
    },
    {
        "name": "Phiếu quà tặng Lẩu Đài Loan Băng Chuyền Shang Chi 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍲"
    },
    {
        "name": "Phiếu quà tặng Lẩu Đài Loan Băng Chuyền Shang Chi 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍲"
    },
    {
        "name": "Phiếu quà tặng Yakimono 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Yakimono 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Yakimono 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Yakimono 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Le Monde Steak 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Phiếu quà tặng Le Monde Steak 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Phiếu quà tặng Le Monde Steak 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Phiếu quà tặng Le Monde Steak 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Voucher giảm 30% tối đa 50.000đ cho dịch vụ Vệ sinh Máy lạnh trên bTaskee",
        "description": "Dịch vụ",
        "points": 50000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "E-Coupon giảm giá trị giá 200K tại nhà hàng ImeatU",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "Giảm giá 10% cho Khách hàng mua hàng online tại website Tronsmartvietnam.com",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Voucher giảm giá 200k cho tất cả dịch vụ tại Hệ thống Nha Khoa BeDental",
        "description": "Thời trang & Làm đẹp",
        "points": 90000,
        "type": "Mass",
        "icon": "🦷"
    },
    {
        "name": "Giảm giá 50K khi đặt vé máy bay tại Jet24",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "[UrBox Premium] Full lượt (Green fee, Caddy fee, 1/2 cart)",
        "description": "Giải Trí",
        "points": 35000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 7-Eleven 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 7-Eleven 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 7-Eleven 75.000 đ",
        "description": "Dịch vụ",
        "points": 750000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 7-Eleven 250.000 đ",
        "description": "Dịch vụ",
        "points": 2500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Annam Gourmet 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Annam Gourmet 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Annam Gourmet 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Annam Gourmet 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Annam Gourmet 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 7-Eleven 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 7-Eleven 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Kids Plaza 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Kids Plaza 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Kids Plaza 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Kids Plaza 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vua Nệm 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] L's Place 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vua Nệm 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vua Nệm 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] L's Place 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] L's Place 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] L's Place 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] L's Place 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Kids Plaza 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Kids Plaza 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Annam Gourmet 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Kids Plaza 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] AEON MALL (không bao gồm siêu thị Aeon) 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] AEON MALL (không bao gồm siêu thị Aeon) 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] AEON MALL (không bao gồm siêu thị Aeon) 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] AEON MALL (không bao gồm siêu thị Aeon) 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] AEON MALL (không bao gồm siêu thị Aeon) 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Yen Market 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Yen Market 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Yen Market 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Yen Market 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Yen Market 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Everon 70.000 đ",
        "description": "Dịch vụ",
        "points": 700000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Everon 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Everon 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Everon 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Everon 250.000 đ",
        "description": "Dịch vụ",
        "points": 2500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vua Nệm 3.000.000 đ",
        "description": "Dịch vụ",
        "points": 30000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Everon 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Everon 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Điện Máy Chợ Lớn 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] Điện Máy Chợ Lớn 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] Điện Máy Chợ Lớn 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] Điện Máy Chợ Lớn 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] Điện Máy Chợ Lớn 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] GO! & BIG C 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] GO! & BIG C 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Điện Máy Chợ Lớn 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] GO! & BIG C 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] GO! & BIG C 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] GO! & BIG C 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] GO! & BIG C 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] GO! & BIG C 5.000.000 đ",
        "description": "Dịch vụ",
        "points": 50000000,
        "type": "Premium",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] GO! & BIG C 2.000.000 đ",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Annam Gourmet 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Annam Gourmet 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] GO! & BIG C 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Soc & Brothers 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Soc & Brothers 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Em Bé Easy 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Em Bé Easy 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Em Bé Easy 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Annam Gourmet 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Em Bé Easy 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Em Bé Easy 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Index Living Mall 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Soc & Brothers 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Index Living Mall 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Index Living Mall 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MM MEGA MARKET 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Index Living Mall 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Index Living Mall 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MM MEGA MARKET 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MM MEGA MARKET 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MM MEGA MARKET 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] XIN CHÀO KOREA MART 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MM MEGA MARKET 2.000.000 đ",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] MM MEGA MARKET 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] XIN CHÀO KOREA MART 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] XIN CHÀO KOREA MART 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] XIN CHÀO KOREA MART 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Pet Mart 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Pet Mart 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] XIN CHÀO KOREA MART 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Pet Mart 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Pet Mart 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opmart 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] MM MEGA MARKET 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Pet Mart 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opmart 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Co.opmart 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Co.opXtra 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opXtra 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opmart 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Finelife 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opXtra 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opXtra 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Finelife 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Finelife 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Finelife 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opmart 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Co.opmart 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Co.opXtra 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opXtra 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Finelife 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Finelife 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opXtra 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] My Kingdom 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] My Kingdom 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Finelife 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] My Kingdom 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] My Kingdom 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] My Kingdom 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vitamin House 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vitamin House 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bon Grocer 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vitamin House 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vitamin House 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vitamin House 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bon Grocer 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bon Grocer 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bon Grocer 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Circle K 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bon Grocer 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Circle K 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Circle K 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Circle K 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Circle K 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Di Động, Điện Máy Xanh, TopZone, AVAKids 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Di Động, Điện Máy Xanh, TopZone, AVAKids 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] Bách Hóa Xanh 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Di Động, Điện Máy Xanh, TopZone, AVAKids 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "📺"
    },
    {
        "name": "[UrBox Voucher] Bách Hóa Xanh 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Bách Hóa Xanh 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] WinMart/ WinMart+/WiN 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] WinMart/ WinMart+/WiN 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] WinMart/ WinMart+/WiN 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] WinMart/ WinMart+/WiN 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng D1-concepts 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng D1-concepts 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng D1-concepts 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Golden Gate 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Golden Gate 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Golden Gate 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Golden Gate 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Vé Tham Quan Đài Quan Sát Lotte Hà Nội Sky (Người Lớn)",
        "description": "Giải Trí",
        "points": 2300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 82X 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 82X 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 82X 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 82X 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 82X 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 82X 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 82X 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 82X 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] GoFood 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] GoFood 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] GoFood 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 Vé xem phim Lotte Cinema",
        "description": "Giải Trí",
        "points": 1200000,
        "type": "Mass",
        "icon": "🎬"
    },
    {
        "name": "[UrBox Voucher] Voucher mua sắm áp dụng tại cửa hàng 100.000đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Voucher mua sắm áp dụng tại cửa hàng 50.000đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Voucher mua sắm áp dụng tại cửa hàng 200.000đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Voucher mua sắm áp dụng tại cửa hàng 1.000.000đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Voucher mua sắm áp dụng tại cửa hàng 500.000đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "Thẻ nạp Mobifone 500.000VND",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Vinaphone 200.000đ",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Vinaphone 300.000đ",
        "description": "Nạp Thẻ",
        "points": 3000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Mobifone 200.000VND",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Mobifone 300.000VND",
        "description": "Nạp Thẻ",
        "points": 3000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Vinaphone 500.000đ",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Viettel 200.000đ",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Viettel 300.000đ",
        "description": "Nạp Thẻ",
        "points": 3000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Viettel 500.000đ",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng TOUS les JOURS 30K",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng TOUS les JOURS 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng TOUS les JOURS 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng TOUS les JOURS 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng TOUS les JOURS 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng TOUS les JOURS 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "Mytour.vn 2000k",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mytour.vn 500k",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mytour.vn 100k",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Vé vào cổng cho bé tại OMars Skills Academy & Kids Cafe - Áp dụng cuối tuần và lễ",
        "description": "Giải Trí",
        "points": 1790000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Shirmp Burger Value",
        "description": "Ăn uống",
        "points": 860000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Bulgogi Burger Value",
        "description": "Ăn uống",
        "points": 830000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Fish Burger Combo",
        "description": "Ăn uống",
        "points": 700000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Cheese Burger Combo",
        "description": "Ăn uống",
        "points": 690000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Lotteria 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Lotteria 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu Quà Tặng Quiches Ice Cream 10K",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu Quà Tặng Quiches Ice Cream 20K",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu Quà Tặng Quiches Ice Cream 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu Quà Tặng Quiches Ice Cream 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu Quà Tặng Quiches Ice Cream 30K",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu Quà Tặng Orifood BBQ & Hotpot 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Phiếu Quà Tặng Orifood BBQ & Hotpot 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Phiếu Quà Tặng Orifood BBQ & Hotpot 300K",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Phiếu Quà Tặng Orifood BBQ & Hotpot 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Lấy nhân mụn chuẩn y khoa, phun oxi tươi tại Juna Spa",
        "description": "Thời trang & Làm đẹp",
        "points": 990000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "90 phút chăm sóc trẻ hóa da, massage nâng cơ tại Juna Spa",
        "description": "Thời trang & Làm đẹp",
        "points": 990000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "75 phút gội đầu dưỡng sinh, massage cổ vai gáy tại Juna Spa",
        "description": "Thời trang & Làm đẹp",
        "points": 990000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "Thẻ điện thoại Viettel 1000K",
        "description": "Nạp Thẻ",
        "points": 10000000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Phiếu Quà Tặng GrabGifts 500K",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "🛵"
    },
    {
        "name": "Phiếu Quà Tặng GrabGifts 200K",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "🛵"
    },
    {
        "name": "Phiếu Quà Tặng GrabGifts 100K",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "🛵"
    },
    {
        "name": "Phiếu Quà Tặng GrabGifts 50K",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "🛵"
    },
    {
        "name": "Phiếu Quà Tặng GrabGifts 30K",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "🛵"
    },
    {
        "name": "[Giftpop] Phiếu Quà Tặng Chuk Tea & Coffee - Chuk Express 30K",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[Giftpop] Phiếu Quà Tặng Chuk Tea & Coffee - Chuk Express 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[Giftpop] Phiếu Quà Tặng Chuk Tea & Coffee - Chuk Express 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[Giftpop] Phiếu Quà Tặng Chuk Tea & Coffee - Chuk Express 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Phiếu quà tặng BB Wellness 1000k",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Ngân ĐÌnh Restaurant 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PhinDeli 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng BB Wellness 500k",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Ngân ĐÌnh Restaurant 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PhinDeli 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Hoa Yêu Thương 1000K",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Phiếu quà tặng Ngân ĐÌnh Restaurant 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PhinDeli 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Hoa Yêu Thương 500K",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Phiếu quà tặng Le Café Restaurant & Bar 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PhinDeli 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Hoa Yêu Thương 200K",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Phiếu quà tặng Le Café Restaurant & Bar 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PhinDeli 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Hoa Yêu Thương 100K",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Phiếu quà tặng Le Café Restaurant & Bar 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PhinDeli 30K",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Beloved & Beyond 1000K",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Le Café Restaurant & Bar 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng The Bunny Coffee 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Phiếu quà tặng Beloved & Beyond 500K",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Bornga/Paik Jong Wons Kitchen 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng The Bunny Coffee 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Phiếu quà tặng Beloved & Beyond 200K",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Bornga/Paik Jong Wons Kitchen 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng The Bunny Coffee 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Phiếu quà tặng On-Yasai Shabu Shabu 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Beloved & Beyond 100K",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Bornga/Paik Jong Wons Kitchen 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng The Bunny Coffee 30K",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Phiếu quà tặng On-Yasai Shabu Shabu 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Bornga/Paik Jong Wons Kitchen 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng On-Yasai Shabu Shabu 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Gyu-Kaku 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng On-Yasai Shabu Shabu 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Gyu-Kaku 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng June Noodle House 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Gyu-Kaku 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng June Noodle House 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Gyu-Kaku 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Pizza 4P's 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "Phiếu quà tặng June Noodle House 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiền mặt Mầm Gạo Spa 300k",
        "description": "Thời trang & Làm đẹp",
        "points": 3000000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "Phiếu quà tặng Pizza 4P's 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "Phiếu quà tặng June Noodle House 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiền mặt Mầm Gạo Spa 500k",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "Phiếu quà tặng Pizza 4P's 300k",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "Phiếu quà tặng tiền mặt Mầm Gạo Spa 200k",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "Phiếu quà tặng Pizza 4P's 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "Phiếu quà tặng Westway Dental 1000k",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Pizza 4P's 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "Phiếu quà tặng Westway Dental 500k",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Hoàng Yến 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Westway Dental 200k",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Hoàng Yến 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Jumbo Seafood 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Westway Dental 100k",
        "description": "Thời trang & Làm đẹp",
        "points": 1000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Hoàng Yến 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Jumbo Seafood 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Moonhee Hair Salon 1000k",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Hoàng Yến 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Jumbo Seafood 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Moonhee Hair Salon 500k",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Jumbo Seafood 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Moonhee Hair Salon 200k",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Spice World 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Bác Tôm 500k",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Spice World 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Bác Tôm 200k",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Spice World 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Bác Tôm 100k",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Spice World 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng K-Market 300k",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Sushi Tei 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "Phiếu quà tặng K-Market 500k",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Sushi Tei 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "Phiếu quà tặng K-Market 200k",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Sushi Tei 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "Phiếu quà tặng K-Market 100k",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Sushi Tei 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "Phiếu quà tặng LocknLock 1000k",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Innisfree 1000k",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng LocknLock 500k",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Innisfree 500k",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng LocknLock 200k",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Innisfree 200k",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng LocknLock 100k",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Otoké Chicken 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Innisfree 100k",
        "description": "Thời trang & Làm đẹp",
        "points": 1000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng LocknLock 50k",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Otoké Chicken 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Laneige 1000K",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng LocknLock 30k",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Otoké Chicken 300k",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Laneige 500K",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Mắt Kính Tâm Đức 1000K",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Otoké Chicken 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Laneige 200K",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Mắt Kính Tâm Đức 500K",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Otoké Chicken 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Laneige 100K",
        "description": "Thời trang & Làm đẹp",
        "points": 1000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Thẻ điện thoại Vietnamobile 500K",
        "description": "Nạp Thẻ",
        "points": 5000000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Phiếu quà tặng Mắt Kính Tâm Đức 200K",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Gong Cha 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Thẻ điện thoại Vietnamobile 300K",
        "description": "Nạp Thẻ",
        "points": 3000000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Phiếu quà tặng Mắt Kính Tâm Đức 100K",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Gong Cha 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Thẻ điện thoại Vietnamobile 200K",
        "description": "Nạp Thẻ",
        "points": 2000000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Phiếu quà tặng KaT Jewelry 1000K",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Gong Cha 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Thẻ điện thoại Vietnamobile 100K",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Phiếu quà tặng KaT Jewelry 500K",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng D1-concepts 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Gong Cha 30K",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Thẻ điện thoại Vietnamobile 50K",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Phiếu quà tặng KaT Jewelry 200K",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Thẻ điện thoại Vietnamobile 20K",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Phiếu quà tặng KaT Jewelry 100K",
        "description": "Thời trang & Làm đẹp",
        "points": 1000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Thẻ điện thoại Vietnamobile 10K",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Phiếu quà tặng PNJ 2000k",
        "description": "Thời trang & Làm đẹp",
        "points": 20000000,
        "type": "Premium",
        "icon": "💍"
    },
    {
        "name": "Phiếu quà tặng Cộng Cà Phê 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "HS Chicken",
        "description": "Ăn uống",
        "points": 400000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PNJ 1000k",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "💍"
    },
    {
        "name": "Phiếu quà tặng Cộng Cà Phê 50k",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Cheese Chicken",
        "description": "Ăn uống",
        "points": 400000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PNJ 500k",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💍"
    },
    {
        "name": "Phiếu quà tặng Cộng Cà Phê 30k",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Bulgogi Burger Set",
        "description": "Ăn uống",
        "points": 600000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PNJ 300k",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "💍"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng Phúc Long 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Burger Set",
        "description": "Ăn uống",
        "points": 1610000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PNJ 200k",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💍"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng Phúc Long 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Cheese Stick Set",
        "description": "Ăn uống",
        "points": 490000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PNJ 100k",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💍"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng Phúc Long 50k",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng PNJ 50k",
        "description": "Thời trang & Làm đẹp",
        "points": 500000,
        "type": "Mass",
        "icon": "💍"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng Phúc Long 30k",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Chicken Set",
        "description": "Ăn uống",
        "points": 830000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Ninh Khương 1000k",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Premium",
        "icon": "👕"
    },
    {
        "name": "[Giftpop] Phiếu quà tặng Phúc Long 20k",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Ninh Khương 500k",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng ToCoToCo 20K",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Ninh Khương 200k",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng ToCoToCo 30K",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Ninh Khương 100k",
        "description": "Thời trang & Làm đẹp",
        "points": 1000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Cuốn N Roll 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng ToCoToCo 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Dottie 1000k",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Premium",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Cuốn N Roll 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng ToCoToCo 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Dottie 500k",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Cuốn N Roll 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng ToCoToCo 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Dottie 200k",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Cuốn N Roll 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Sargon Bistro 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Dottie 100k",
        "description": "Thời trang & Làm đẹp",
        "points": 1000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng JiangHu Heroes' Hotpot 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Sargon Bistro 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Marc Fashion 1000K",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Premium",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng JiangHu Heroes' Hotpot 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Sargon Bistro 300k",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Marc Fashion 500K",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng JiangHu Heroes' Hotpot 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Sargon Bistro 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Marc Fashion 200K",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng JiangHu Heroes' Hotpot 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Sargon Bistro 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Marc Fashion 100K",
        "description": "Thời trang & Làm đẹp",
        "points": 1000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Jeonbok 1000K",
        "description": "Ăn uống",
        "points": 9000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiền mặt Paris Baguette 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng ELLY 1.000.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Premium",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Jeonbok 500K",
        "description": "Ăn uống",
        "points": 4500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiền mặt Paris Baguette 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng ELLY 500.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Jeonbok 300K",
        "description": "Ăn uống",
        "points": 2700000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiền mặt Paris Baguette 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng ELLY 200.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Jeonbok 200K",
        "description": "Ăn uống",
        "points": 1800000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiền mặt Paris Baguette 50k",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng ELLY 100.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 1000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Phiếu quà tặng Jeonbok 100K",
        "description": "Ăn uống",
        "points": 900000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiền mặt Paris Baguette 30k",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Spicy Box 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng BreadTalk 1000K",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Spicy Box 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng BreadTalk 500K",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Spicy Box 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng BreadTalk 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiNiWorld 1000k",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng GS25 20k",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Spicy Box 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng BreadTalk 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiNiWorld 500k",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng GS25 30k",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Chicken Plus 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiNiWorld 200k",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng GS25 50k",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Chicken Plus 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiNiWorld 100k",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng GS25 100k",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Chicken Plus 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiNiWorld 50k",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Chicken Plus 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng tiNiWorld 30k",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Jinro BBQ 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍖"
    },
    {
        "name": "Phiếu quà tặng VIP Soc&Brothers 1000k (Áp dụng cho tất cả sản phẩm)",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Jinro BBQ 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Phiếu quà tặng VIP Soc&Brothers 500k (Áp dụng cho tất cả sản phẩm)",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Jinro BBQ 200k",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Phiếu quà tặng VIP Soc&Brothers 300k (Áp dụng cho tất cả sản phẩm)",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Jinro BBQ 100k",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Phiếu quà tặng Beard Papas 200K",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng VIP Soc&Brothers 200k (Áp dụng cho tất cả sản phẩm)",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Jang Gun Zip 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Beard Papas 100K",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng VIP Soc&Brothers 100k (Áp dụng cho tất cả sản phẩm)",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Jang Gun Zip 500k",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Beard Papas 50K",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng VIP Soc&Brothers 50k (Áp dụng cho tất cả sản phẩm)",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Jang Gun Zip 300k",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Beard Papas 30K",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng BB Wellness 2000k",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "Phiếu quà tặng Ngân ĐÌnh Restaurant 1000k",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "Phiếu quà tặng Beard Papas 20K",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "CITIGYM - Thẻ tập luyện miễn phí Classic Plus - 30 ngày",
        "description": "Dịch vụ",
        "points": 0,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Massage body, foot chuyên sâu, gội thảo dược tại Hệ thống Rose Spa",
        "description": "Thời trang & Làm đẹp",
        "points": 2739000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "90 phút gội dưỡng sinh trị liệu, massage foot tại Hệ thống Rose Spa",
        "description": "Thời trang & Làm đẹp",
        "points": 2189000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "Chăm sóc, điện di, trẻ hoá da chuyên sâu tại Hệ thống Rose Spa",
        "description": "Thời trang & Làm đẹp",
        "points": 1639000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Voucher] Nhà thuốc An Khang 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhà thuốc An Khang 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhà thuốc An Khang 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Vé Show Rối Mơ (Life Puppets) - tại Nhà hát Đó - Hạng vé Dragon cho 01 người lớn",
        "description": "Giải Trí",
        "points": 5700000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Vé Show Rối Mơ (Life Puppets) - tại Nhà hát Đó - Hạng vé Tiger cho 01 người lớn",
        "description": "Giải Trí",
        "points": 4500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Vé Show Rối Mơ (Life Puppets) - tại Nhà hát Đó - Hạng vé Dragon cho 01 trẻ em",
        "description": "Giải Trí",
        "points": 4000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Vé Show Rối Mơ (Life Puppets) - tại Nhà hát Đó - Hạng vé Zodiac cho 01 người lớn",
        "description": "Giải Trí",
        "points": 3800000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Vé Show Rối Mơ (Life Puppets) - tại Nhà hát Đó - Hạng vé Tiger cho 01 trẻ em",
        "description": "Giải Trí",
        "points": 3100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Vé Show Rối Mơ (Life Puppets) - tại Nhà hát Đó - Hạng vé Zodiac cho 01 trẻ em",
        "description": "Giải Trí",
        "points": 2800000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Traveloka 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Traveloka 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU23: 1 vé Sunworld Fansipan Legend - Cáp Treo Fansipan - vé người lớn",
        "description": "Giải Trí",
        "points": 8000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Traveloka 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU89: 01 vé thủy phi cơ bay ngắm cảnh vịnh Hạ Long cuối tuần (T7-CN)",
        "description": "Giải Trí",
        "points": 18000000,
        "type": "Premium",
        "icon": "✈️"
    },
    {
        "name": "PSU88: 01 vé thủy phi cơ bay ngắm cảnh vịnh Hạ Long trong tuần (T2 - T6)",
        "description": "Giải Trí",
        "points": 16000000,
        "type": "Premium",
        "icon": "✈️"
    },
    {
        "name": "PSU24: 1 vé Sunworld Fansipan Legend - Cáp Treo Fansipan - vé trẻ em",
        "description": "Giải Trí",
        "points": 5500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU26: 1 vé Sunworld Hòn Thơm - Cáp treo 2 chiều & Công viên nước - vé trẻ em",
        "description": "Giải Trí",
        "points": 4500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU25: 1 vé Sunworld Hòn Thơm - Cáp treo 2 chiều & Công viên nước - vé người lớn",
        "description": "Giải Trí",
        "points": 6000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU27: 1 vé Sunworld Bà Nà Hills - vé vào cổng dành cho người lớn",
        "description": "Giải Trí",
        "points": 9000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU29: 1 vé Sunworld Bà Đen Mountain - Cáp treo 02 chiều tuyến đỉnh Vân Sơn - vé người lớn",
        "description": "Giải Trí",
        "points": 3500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU28: 1 vé Sunworld Bà Nà Hills - vé vào cổng dành cho trẻ em",
        "description": "Giải Trí",
        "points": 7500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU31: 1 vé Sunworld Bà Đen Mountain - Cáp treo 02 chiều tuyến chùa Hang - vé người lớn",
        "description": "Giải Trí",
        "points": 2500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU30: 1 vé Sunworld Bà Đen Mountain - Cáp treo 02 chiều tuyến đỉnh Vân Sơn - vé trẻ em",
        "description": "Giải Trí",
        "points": 2500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "PSU32: 1 vé Sunworld Bà Đen Mountain - Cáp treo 02 chiều tuyến chùa Hang - vé trẻ em",
        "description": "Giải Trí",
        "points": 1500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] InterContinental Nha Trang - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Classic City View (Twin only)",
        "description": "Giải Trí",
        "points": 27000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Lalita Boutique Hotel & Spa Ninh Binh - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Deluxe (double/twin)",
        "description": "Giải Trí",
        "points": 14000000,
        "type": "Premium",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Premium] Ana Mandara Villas Đà Lạt Resort & Spa - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Villa room",
        "description": "Giải Trí",
        "points": 26000000,
        "type": "Premium",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Premium] Best Western Premier Sonasea Phú Quốc - 01 đêm nghỉ vào tất cả các ngày trong tuần cho 2 người lớn tại hạng phòng Deluxe Room",
        "description": "Giải Trí",
        "points": 18000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Pistachio Hotel Sapa - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Superior city view",
        "description": "Giải Trí",
        "points": 19000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium]  Fleur De Lys Hotel Quy Nhon - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Deluxe Ocean View",
        "description": "Giải Trí",
        "points": 18000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] The Golf Hub Vietnam 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Voucher] The Golf Hub Vietnam 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Voucher] Thẻ thành viên membership 1 tháng tại The Golf Hub Lý Thường Kiệt",
        "description": "Giải Trí",
        "points": 53000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Voucher] The Golf Hub Vietnam 2.000.000 đ",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Voucher] Thẻ 01 giờ chơi Golf 3D (chỉ áp dụng tại Lý Thường Kiệt)",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Voucher] 01 buổi lẻ học golf - dành cho người lớn (giáo viên Quốc tế PGA)",
        "description": "Giải Trí",
        "points": 35000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Voucher] Thẻ 15h Golf 3D (chỉ áp dụng tại Lý Thường Kiệt)",
        "description": "Giải Trí",
        "points": 60000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Voucher] 01 buổi lẻ học golf - dành cho người lớn (giáo viên Việt Nam)",
        "description": "Giải Trí",
        "points": 19000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Voucher] 01 Buổi học golf lớp nhóm - dành cho trẻ em (giáo viên Quốc tế PGA)",
        "description": "Giải Trí",
        "points": 4000000,
        "type": "Mass",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Voucher] 05 buổi lẻ học golf - dành cho người lớn (giáo viên Việt Nam)",
        "description": "Giải Trí",
        "points": 90000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Premium] Le Jardin Hanoi - 1 đêm nghỉ dành cho 2 người tại hạng phòng Cozy Classic",
        "description": "Giải Trí",
        "points": 15000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Citadines Marina Halong - 1 đêm nghỉ dành cho 2 người tại hạng phòng Deluxe Twin/Executive King",
        "description": "Giải Trí",
        "points": 19000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Vedana Resort - 1 đêm nghỉ dành cho 2 người tại hạng phòng Deluxe",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Maichau Hideaway - 1 đêm nghỉ dành cho 2 người tại hạng phòng Standard",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Novotel Ha Long Bay - 1 đêm nghỉ dành cho 2 người tại hạng phòng Standard King",
        "description": "Giải Trí",
        "points": 19000000,
        "type": "Premium",
        "icon": "✈️"
    },
    {
        "name": "[UrBox Voucher] 01 Vé Ký Ức Hội An - Hạng High",
        "description": "Giải Trí",
        "points": 6500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 Vé Ký Ức Hội An - Hạng Eco",
        "description": "Giải Trí",
        "points": 5100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium Services] Joy camping - cắm trại 1 ngày tại Đền Hùng Phú Thọ",
        "description": "Giải Trí",
        "points": 7900000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 Vé Ký Ức Hội An - Hạng VIP",
        "description": "Giải Trí",
        "points": 10200000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 vé BHD",
        "description": "Giải Trí",
        "points": 1100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium Services] Joy camping - cắm trại 2 ngày tại Đền Hùng Phú Thọ",
        "description": "Giải Trí",
        "points": 9900000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Hotel Colline Đà Lạt - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Superior",
        "description": "Giải Trí",
        "points": 18000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Citadines Bayfront Nha Trang - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Studio Twin",
        "description": "Giải Trí",
        "points": 15500000,
        "type": "Premium",
        "icon": "✈️"
    },
    {
        "name": "[UrBox Voucher] Traveloka 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Đà Lạt Wonder Resort - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Superior garden view",
        "description": "Giải Trí",
        "points": 17000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Seashells Phu Quoc Hotel & Spa - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Classic City View",
        "description": "Giải Trí",
        "points": 22000000,
        "type": "Premium",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Premium] Golf Valley Hotel Đà Lạt - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Superior City View",
        "description": "Giải Trí",
        "points": 16000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Premium] Melia Ba Vì - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng Deluxe",
        "description": "Giải Trí",
        "points": 33000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Legacy Yên Tử - 01 đêm nghỉ dành cho 2 người lớn  tại hạng phòng Superior room Mountain view",
        "description": "Giải Trí",
        "points": 41000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Crystabaya 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "[UrBox Voucher] Crystabaya 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "[UrBox Voucher] Crystabaya 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "[UrBox Voucher] Crystabaya 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "[UrBox Premium] Dolce By Wyndham Hà Nội Golden Lake - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Golden Deluxe",
        "description": "Giải Trí",
        "points": 41500000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Crystabaya 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "[UrBox Premium] Flamingo Đại Lải Resort - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Khu Villa: Forest villa hoặc Hilltop villa",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Flamingo Đại Lải Resort - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Khu Forest In The Sky: Phòng Deluxe Sky Residence",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Flamingo Cat Ba Beach Resort - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Deluxe hướng núi - No Extrabed",
        "description": "Giải Trí",
        "points": 24000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Hotel Sol Halong, Trademark Collection by Wyndham - 01 đêm nghỉ dành ho 2 người lớn tại hạng phòng - Deluxe City View",
        "description": "Giải Trí",
        "points": 16000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Best Western Premier Sapphire Ha Long - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Superior City View",
        "description": "Giải Trí",
        "points": 16000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Delasea Hạ Long Hotel - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Deluxe City View",
        "description": "Giải Trí",
        "points": 14000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Silk Path Grand Sapa Resort & Spa - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Classic Garden",
        "description": "Giải Trí",
        "points": 24000000,
        "type": "Premium",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Premium] Sapa Jade Hill Resort & Spa - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Deluxe Valley View",
        "description": "Giải Trí",
        "points": 23000000,
        "type": "Premium",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Premium] Premier Village Phú Quốc Resort - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Garden Villa (1 phòng ngủ)",
        "description": "Giải Trí",
        "points": 48000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] La Siesta Hội An Resort & Spa - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Deluxe",
        "description": "Giải Trí",
        "points": 19000000,
        "type": "Premium",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Premium] Khách sạn Melia Vinpearl Phú Quốc - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Biệt thự 1 phòng ngủ hướng ra hồ",
        "description": "Giải Trí",
        "points": 35000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Mövenpick Resort Waverly Phú Quốc - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Superior King/Twin Room Garden View (Khu resort)",
        "description": "Giải Trí",
        "points": 23000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] The Anam Cam Ranh - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Balcony Hướng Vườn",
        "description": "Giải Trí",
        "points": 43000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Novotel Phú Quốc Resort - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Superior",
        "description": "Giải Trí",
        "points": 17000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Avani Quy Nhơn Resort - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Avani Deluxe Studio Room",
        "description": "Giải Trí",
        "points": 32000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox premium] Anya Premier Hotel Quy Nhơn - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Premier City",
        "description": "Giải Trí",
        "points": 19000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Fusion Suite Vũng Tàu - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Suite City View",
        "description": "Giải Trí",
        "points": 22000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Tui Blue Nam Hội An - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Superior",
        "description": "Giải Trí",
        "points": 31000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Movenpick Resort Phan Thiết - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Classic room",
        "description": "Giải Trí",
        "points": 23000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Anya Hotel Quy Nhơn - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Deluxe",
        "description": "Giải Trí",
        "points": 18000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Radisson Hotel Đà Nẵng - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Deluxe Twin",
        "description": "Giải Trí",
        "points": 19000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] FLC Halong Bay Golf Club & Luxury Resort  - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Deluxe Golf View",
        "description": "Giải Trí",
        "points": 15000000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "[UrBox Premium] Pullman Phú Quốc Beach resort - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Superior",
        "description": "Giải Trí",
        "points": 31000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] FLC Luxury Hotel Quy Nhơn - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Studio Suite",
        "description": "Giải Trí",
        "points": 15000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] FLC Grand Hotel Sầm Sơn  - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Grand Comfort",
        "description": "Giải Trí",
        "points": 15000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] FLC Luxury Hotel Sầm Sơn - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Studio Living",
        "description": "Giải Trí",
        "points": 15000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Paradise Suites Hotel - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Classic Suite",
        "description": "Giải Trí",
        "points": 14000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] FLC Luxury Resort Vĩnh Phúc - 01 đêm nghỉ dành cho 2 người lớn tại hạng phòng - Deluxe",
        "description": "Giải Trí",
        "points": 15000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Indochine - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Junior Suite",
        "description": "Giải Trí",
        "points": 90000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Orchid Trendy - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Deluxe Balcony",
        "description": "Giải Trí",
        "points": 100000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Orchid Classic - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Suite Balcony",
        "description": "Giải Trí",
        "points": 110000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Ambassador - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Deluxe Ambassador",
        "description": "Giải Trí",
        "points": 90000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Capella - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Oasis Suite",
        "description": "Giải Trí",
        "points": 100000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Paradise Grand Cruises Cat Ba - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Grand Balcony",
        "description": "Giải Trí",
        "points": 90000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Paradise Elegance Ha Long - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Deluxe Balcony",
        "description": "Giải Trí",
        "points": 90000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Heritage Cruises Binh Chuan Cat Ba Archipelago - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Delta Suite",
        "description": "Giải Trí",
        "points": 90000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Le Theatre - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Junior Suite",
        "description": "Giải Trí",
        "points": 90000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Paradise peak - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Junior Suite",
        "description": "Giải Trí",
        "points": 130000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Paradise sails - Hải trình 2N1Đ cho 2 người lớn - Hạng phòng Deluxe Window",
        "description": "Giải Trí",
        "points": 70000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Paradise Delight - Hải trình 4 tiếng kèm bữa tối buffet dành cho 01 khách",
        "description": "Giải Trí",
        "points": 15500000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] 01 Combo: 01 đêm nghỉ tại Khách sạn Paradise Suite kèm ăn tối trên tàu Paradise Delight cho 2 khách",
        "description": "Giải Trí",
        "points": 37000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] 1 vé Sunworld Hạ Long -  Cáp Nữ Hoàng - Vé trẻ em",
        "description": "Giải Trí",
        "points": 2500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] 1 vé Sunworld Hạ Long -  Cáp Nữ Hoàng - Vé người lớn",
        "description": "Giải Trí",
        "points": 3500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] 1 vé Sunworld Hạ Long -  Công viên Rồng - Vé trẻ em",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] 1 vé Sunworld Hạ Long -  Công viên Rồng - Vé người lớn",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] 1 vé Sunworld Hạ Long -  Công viên nước - Vé trẻ em",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] 1 vé Sunworld Hạ Long -  Công viên nước - Vé người lớn",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Du thuyền Paradise Delight - Hải trình 4 tiếng kèm bữa tối buffet dành cho 01 khách (Trẻ em)",
        "description": "Giải Trí",
        "points": 12000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] Voucher dịch vụ sân Golf",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "⛳"
    },
    {
        "name": "[UrBox Premium] 1 vé Sunworld Bà Nà Hills -  Combo Bana Đêm - Vé trẻ em",
        "description": "Giải Trí",
        "points": 6000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Premium] 1 vé Sunworld Bà Nà Hills -  Combo Bana Đêm - Vé người lớn",
        "description": "Giải Trí",
        "points": 8000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Eve Flowers 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Shopee 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Eve Flowers 300.000 đ",
        "description": "Giải Trí",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Eve Flowers 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Eve Flowers 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Lee & Tee 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 1989 Florist 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhóc Giftshop 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhóc Giftshop 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhóc Giftshop 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bác Tôm 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bác Tôm 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Luôn Tươi Sạch 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bác Tôm 300.000 đ",
        "description": "Giải Trí",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Luôn Tươi Sạch 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Luôn Tươi Sạch 300.000 đ",
        "description": "Giải Trí",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhóc Giftshop 300.000 đ",
        "description": "Giải Trí",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhóc Giftshop 250.000 đ",
        "description": "Giải Trí",
        "points": 2500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 1989 Florist 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 1989 Florist 200.000 d",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 1989 Florist 300.000 đ",
        "description": "Giải Trí",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 250.000 đ",
        "description": "Giải Trí",
        "points": 2500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 550.000 đ",
        "description": "Giải Trí",
        "points": 5500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Lee & Tee 350.000 đ",
        "description": "Giải Trí",
        "points": 3500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Lee & Tee 500.000",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhóc Giftshop 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bác Tôm 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Luôn Tươi Sạch 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Klever Fruits 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Klever Fruits 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Klever Fruits 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Klever Fruits 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Shopee 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Shopee 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Shopee 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TQQ 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TQQ 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TQQ 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TQQ 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Lee & Tee 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ADCBook 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ADCBook 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ADCBook 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ADCBook 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tâm Đạt Organic 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ADCBook 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Leafy Flowers 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Leafy Flowers 300.000 đ",
        "description": "Giải Trí",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Leafy Flowers 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Leafy Flowers 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Leafy Flowers 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mã nạp xu Tiki 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Tâm Đạt Organic 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Tâm Đạt Organic 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhã Nam 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhã Nam 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhã Nam 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhã Nam 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] KOS Shop 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] KOS Shop 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] KOS Shop 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Potico.vn 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Potico.vn 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Potico.vn 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Potico.vn 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Potico.vn 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Cá Chép Bookstore 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] KOS Shop 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Cá Chép Bookstore 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Cá Chép Bookstore 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Cá Chép Bookstore 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Cá Chép Bookstore 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online 200.000đ tại Unica",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] 7-Eleven 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online COMBO 4 khóa TIẾNG ANH GIAO TIẾP tại Unica",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online 1.000.000đ tại Unica",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online COMBO 4 khóa TIẾNG NHẬT THẬT DỄ tại Unica",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online COMBO 4 khóa CHINH PHỤC TIẾNG HÀN tại Unica",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online COMBO 4 khóa THIẾT KẾ ẢNH CHUYÊN NGHIỆP tại Unica",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online COMBO 4 khóa TIẾNG TRUNG PHỔ THÔNG tại Unica",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online COMBO 4 khóa GIỮ LỬA HÔN NHÂN HẠNH PHÚC tại Unica",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online COMBO 4 khóa THÀNH THẠO TIN HỌC VĂN PHÒNG tại Unica",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "💼"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online COMBO 4 khóa NUÔI DẠY CON THÔNG MINH tại Unica",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] Thẻ học Online COMBO 4 khóa TẬP YOGA ONLINE TẠI NHÀ tại Unica",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mã nạp xu Tiki 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Nhã Nam 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Khóa học online tại Học viện Shopee 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Khóa học online tại Học viện Shopee 2.000.000 đ",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Grab Food 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "🛵"
    },
    {
        "name": "[UrBox Voucher] ConexMart 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ConexMart 250.000 đ",
        "description": "Giải Trí",
        "points": 2500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ConexMart 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ConexMart 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ConexMart 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Luôn Tươi Sạch 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vera 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vera 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vera 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vera 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Jockey 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vera 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Jockey 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Jockey 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Jockey 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Grab Food 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "🛵"
    },
    {
        "name": "[UrBox Voucher] Jockey 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Grab Mart 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "🛵"
    },
    {
        "name": "[UrBox Voucher] Grab Mart 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "🛵"
    },
    {
        "name": "[UrBox Voucher] ShopeeFood 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "Voucher Trứng gà 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ShopeeFood 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] ShopeeFood 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] TASTY Kitchen - Chỉ áp dụng TP.Hồ Chí Minh 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TASTY Kitchen - Chỉ áp dụng TP.Hồ Chí Minh 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TASTY Kitchen - Chỉ áp dụng TP.Hồ Chí Minh 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TASTY Kitchen - Chỉ áp dụng TP.Hồ Chí Minh 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TASTY Kitchen - Chỉ áp dụng TP.Hồ Chí Minh 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bác Tôm 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Potico.vn 300.000 đ",
        "description": "Giải Trí",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bó hoa Majori",
        "description": "Giải Trí",
        "points": 16000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Bó hoa Clara",
        "description": "Giải Trí",
        "points": 18000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Bó hoa Farah",
        "description": "Giải Trí",
        "points": 13000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Bó hoa Adalicia",
        "description": "Giải Trí",
        "points": 25000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Bó hoa Donna",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Bó hoa Catherine",
        "description": "Giải Trí",
        "points": 19000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Bó hoa Le Róse",
        "description": "Giải Trí",
        "points": 22000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Bó hoa Dailys",
        "description": "Giải Trí",
        "points": 8000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Bó hoa Singing Orpink",
        "description": "Giải Trí",
        "points": 8000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] KOS Shop 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SÓI BIỂN 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SÓI BIỂN 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SÓI BIỂN 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SÓI BIỂN 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] SÓI BIỂN 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bác Tôm 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Leafy Flowers 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Leafy Flowers 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 1989 Florist 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 1989 Florist 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TASTY Kitchen - Chỉ áp dụng TP.Hồ Chí Minh 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TASTY Kitchen - Chỉ áp dụng TP.Hồ Chí Minh 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhã Nam 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Cá Chép Bookstore 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhã Nam 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vera 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vera 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Jockey 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Jockey 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Marc Fashion 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Marc Fashion 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] KOS Shop 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mắt Kính Tâm Đức 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] KOS Shop 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mắt Kính Tâm Đức 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mắt Kính Tâm Đức 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mắt Kính Tâm Đức 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sado - Săn Đồ Mỹ 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sado - Săn Đồ Mỹ 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sado - Săn Đồ Mỹ 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sado - Săn Đồ Mỹ 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sado - Săn Đồ Mỹ 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mắt Kính Tâm Đức 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Bác Tôm 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 3SACH MART 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Leafy Flowers 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] TASTY Kitchen - Chỉ áp dụng TP.Hồ Chí Minh 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 1989 Florist 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Nhã Nam 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Cá Chép Bookstore 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Jockey 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vera 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] KOS Shop 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Marc Fashion 10.000 đ",
        "description": "Giải Trí",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrDeal] Ưu đãi Bộ Ga Giường Queen BLASKY",
        "description": "Giải Trí",
        "points": 11900000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrDeal] Ưu đãi Bộ Chén Đĩa KARIENA",
        "description": "Giải Trí",
        "points": 5990000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrDeal] Ưu đãi Đồng Hồ Để Bàn MARC",
        "description": "Giải Trí",
        "points": 1990000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrDeal] Ưu đãi Tách & Dĩa KASIA Màu Trắng",
        "description": "Giải Trí",
        "points": 3990000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrDeal] Ưu đãi Đồng Hồ Treo Tường JILLITALUN Màu Gỗ Tự Nhiên",
        "description": "Giải Trí",
        "points": 15272000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrDeal] Ưu đãi Kệ Đa Năng BATEL Màu Trắng",
        "description": "Giải Trí",
        "points": 5592000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mắt Việt 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrDeal] Ưu đãi Chăn DIPPY-P",
        "description": "Giải Trí",
        "points": 4392000,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "[UrBox Voucher] Mắt Việt 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mắt Việt 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mắt Việt 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mắt Việt 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Fresh Market 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Fresh Market 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Fresh Market 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Fresh Market 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Fresh Market 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Supar 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Supar 200.000 d",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Supar 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Supar 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Supar 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] iTel 10.000 đ",
        "description": "Dịch vụ",
        "points": 100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] iTel 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] iTel 20.000 đ",
        "description": "Dịch vụ",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] iTel 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] iTel 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] iTel 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Co.opmart 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Flynow 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Descente 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Descente 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Descente 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Descente 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ASH 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ASH 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ASH 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] ASH 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 300.000 đ",
        "description": "Dịch vụ",
        "points": 3000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 250.000 đ",
        "description": "Dịch vụ",
        "points": 2500000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 800.000 đ",
        "description": "Dịch vụ",
        "points": 8000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 400.000 đ",
        "description": "Dịch vụ",
        "points": 4000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Yume Florist 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Hoa Yêu Thương 2.000.000 đ",
        "description": "Dịch vụ",
        "points": 20000000,
        "type": "Premium",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Yume Florist 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Yume Florist 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Yume Florist 2.000.000 đ",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Yume Florist 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Hộp hoa tươi say đắm",
        "description": "Giải Trí",
        "points": 8000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Lan Hồ Điệp cao cấp",
        "description": "Giải Trí",
        "points": 6000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Hộp hoa tươi ngát hương",
        "description": "Giải Trí",
        "points": 8000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Sablanca 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sablanca 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sablanca 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sablanca 300.000 đ",
        "description": "Giải Trí",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sablanca 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Sablanca 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] The Coffee House 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] The Coffee House 75.000 đ",
        "description": "Ăn uống",
        "points": 750000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] The Coffee House 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher]RuNam 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher]RuNam 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher]RuNam 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher]RuNam 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher]RuNam 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gongcha 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gongcha 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Artisée 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Artisée 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Artisée 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Artisée 75.000 đ",
        "description": "Ăn uống",
        "points": 750000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Artisée 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] The Coffee House 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Café Terrace 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Café Terrace 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Café Terrace 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Café Terrace 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Café Terrace 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ciao Café 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ciao Café 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ciao Café 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ciao Café 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ciao Café 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] The Coffee House 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox eCard] Starbucks 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox eCard] Starbucks 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Trà sữa KOI Thé 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox eCard] Starbucks 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Trà sữa KOI Thé 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Trà sữa KOI Thé 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] The Coffee House 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Mylife Coffee 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Mylife Coffee 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Mylife Coffee 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Mylife Coffee 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Kohi Coffee 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Kohi Coffee 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Kohi Coffee 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Kohi Coffee 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Highlands Coffee 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Highlands Coffee 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Highlands Coffee 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Thức Coffee 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Thức Coffee 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Thức Coffee 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher ] Gloria Jean's Coffees 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher ] Gloria Jean's Coffees 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher ] Gloria Jean's Coffees 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher ] Gloria Jean's Coffees 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher ] Gloria Jean's Coffees 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] MOJO Boutique Coffee 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] MOJO Boutique Coffee 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] MOJO Boutique Coffee 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] MOJO Boutique Coffee 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] MOJO Boutique Coffee 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] PhinDeli Cafe 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] PhinDeli Cafe 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] PhinDeli Cafe 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] PhinDeli Cafe 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] PhinDeli Cafe 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Saigon Casa Cafe 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Saigon Casa Cafe 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Saigon Casa Cafe 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Saigon Casa Cafe 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Trung Nguyên Legend Café 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Saigon Casa Cafe 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Trung Nguyên Legend Café 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Trung Nguyên Legend Café 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Trung Nguyên Legend Café 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Twitter Beans Coffee 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Trung Nguyên Legend Café 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Twitter Beans Coffee 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Nhà Ngói Café 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nhà Ngói Café 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nhà Ngói Café 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nhà Ngói Café 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nhà Ngói Café 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Katinat Saigon Káfe 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Combo Thẻ đặc quyền và 01 đồ uống size M",
        "description": "Ăn uống",
        "points": 990000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Katinat Saigon Káfe 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Katinat Saigon Káfe 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Katinat Saigon Káfe 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Katinat Saigon Káfe 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Katinat Saigon Káfe 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Universal Tea 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Universal Tea 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Universal Tea 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Universal Tea 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Universal Tea 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] JOLLIBEE 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] JOLLIBEE 75.000 đ",
        "description": "Ăn uống",
        "points": 750000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Grand Castella 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nét Huế 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nét Huế 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gia Thành 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nét Huế 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gia Thành 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gia Thành 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Grand Castella 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nét Huế 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 75.000 đ",
        "description": "Ăn uống",
        "points": 750000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sweet Home Bakery 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ô mai Hồng Lam 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sweet Home Bakery 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ô mai Hồng Lam 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Bready 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ô mai Hồng Lam 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sweet Home Bakery 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Bready 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ô mai Hồng Lam 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sweet Home Bakery 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Bready 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 550.000 đ",
        "description": "Ăn uống",
        "points": 5500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hotto 75.000 đ",
        "description": "Ăn uống",
        "points": 750000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Dì Mai 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hotto 550.000 đ",
        "description": "Ăn uống",
        "points": 5500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hotto 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Vietstreet 75.000 đ",
        "description": "Ăn uống",
        "points": 750000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hotto 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Vietstreet 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Vietstreet 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hotto 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nét Huế 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Vietstreet 550.000 đ",
        "description": "Ăn uống",
        "points": 5500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] JOLLIBEE 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gia Thành 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] JOLLIBEE 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] JOLLIBEE 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Fresh Garden Hà Nội 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Fresh Garden Hà Nội 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Fresh Garden Hà Nội 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Fresh Garden Hà Nội 350.000 đ",
        "description": "Ăn uống",
        "points": 3500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Fresh Garden Hà Nội 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Fresh Garden Hà Nội 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Daruma 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Fresh Garden Hà Nội 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Daruma 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Daruma 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shogun Japanese Street BBQ 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Shogun Japanese Street BBQ 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Daruma 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shogun Japanese Street BBQ 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Shogun Japanese Street BBQ 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Shogun Japanese Street BBQ 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Daruma 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Daruma 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sumo Yakiniku 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sumo Yakiniku 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sumo Yakiniku 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sumo Yakiniku 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sumo Yakiniku 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sumo Yakiniku 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] K-pub 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] K-pub 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] K-pub 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] K-pub 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] K-pub 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] K-pub 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Manwah 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Manwah 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Manwah 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Manwah 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Manwah 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gogi House 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Manwah 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gogi House 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gogi House 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gogi House 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gogi House 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gogi House 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hutong 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hutong 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hutong 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hutong 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hutong 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hutong 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] iSushi 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] iSushi 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] iSushi 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] iSushi 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] iSushi 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] iSushi 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Ashima 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ashima 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ashima 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ashima 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ashima 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ashima 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] 37th Street 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] 37th Street 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] 37th Street 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] 37th Street 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] 37th Street 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] 37th Street 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Cowboy Jack's 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Cowboy Jack's 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Cowboy Jack's 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Cowboy Jack's 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Cowboy Jack's 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Crystal Jade 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Cowboy Jack's 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Crystal Jade 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Crystal Jade 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Crystal Jade 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Crystal Jade 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Grand Castella 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Crystal Jade 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 75.000 đ",
        "description": "Ăn uống",
        "points": 750000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Grand Castella 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] JOLLIBEE 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ô mai Hồng Lam 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] San Fu Lou 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] San Fu Lou 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] San Fu Lou 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] San Fu Lou 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Dì Mai 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Dì Mai 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria CHICKEN 1PCS",
        "description": "Ăn uống",
        "points": 350000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Dì Mai 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria SHAKE CHICKEN",
        "description": "Ăn uống",
        "points": 400000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria M-B2B-CHICKEN SET CB",
        "description": "Ăn uống",
        "points": 830000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Dì Mai 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Dì Mai 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] San Fu Lou 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] San Fu Lou 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Al Fresco's 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Al Fresco's 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Al Fresco's 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Al Fresco's 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Al Fresco's 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Pepperonis 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Pepperonis 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Pepperonis 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Pepperonis 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Pepperonis 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Jacksons Steakhouse 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Jacksons Steakhouse 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Jacksons Steakhouse 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Jacksons Steakhouse 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Jacksons Steakhouse 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Jaspas 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Voucher] Jaspas 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Voucher] Jaspas 100.000",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Voucher] Jaspas 1.000.000",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Voucher] Jaspas 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Voucher] Phiếu quà tặng Paris Baguette 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Fresh Garden Hà Nội 75.000 đ",
        "description": "Ăn uống",
        "points": 750000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Phiếu quà tặng Paris Baguette 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Phiếu quà tặng Paris Baguette 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Phiếu quà tặng Paris Baguette 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Voucher TOUS les JOURS 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Phiếu quà tặng Paris Baguette 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Voucher TOUS les JOURS 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Voucher TOUS les JOURS 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Voucher TOUS les JOURS 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Voucher TOUS les JOURS 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria Fish Burger Set (1 Fish Burger + 1 Pepsi M)",
        "description": "Ăn uống",
        "points": 520000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] BreadTalk 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] BreadTalk 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] BreadTalk 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] BreadTalk 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] BreadTalk 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Oven D'or - Buffet tối trong tuần (T2 - T5) dành cho 01 người",
        "description": "Ăn uống",
        "points": 11500000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Oven D'or - Buffet trưa trong tuần (T2 - T5) dành cho 01 người",
        "description": "Ăn uống",
        "points": 6800000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium Service] Set trà chiều hàng ngày tại nhà hàng Oven D’or cho 2 người",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium Service] Set menu Hemispheres Signature tại nhà hàng Hemisphere dành cho 01 người",
        "description": "Ăn uống",
        "points": 16000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Genshi Yaki 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Genshi Yaki 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Genshi Yaki 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Genshi Yaki 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Genshi Yaki 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi & Sake Pub 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi & Sake Pub 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi & Sake Pub 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi & Sake Pub 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi Premium 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi & Sake Pub 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi Premium 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi Premium 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi Premium 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Yen Sushi Premium 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Shamoji Robata Yaki 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shamoji Robata Yaki 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shamoji Robata Yaki 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shamoji Robata Yaki 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium Services] Luxury Set Menu cho 02 khách bao gồm 02 ly rượu vang tại nhà hàng Satine Restaurant",
        "description": "Ăn uống",
        "points": 30000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Shamoji Robata Yaki 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium Services] Family Set menu cho 04 khách",
        "description": "Ăn uống",
        "points": 51000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium Services] Premium Set Menu cho 02 khách bao gồm 02 ly nước trái cây hoặc nước ngọt tại nhà hàng Satine Restaurant",
        "description": "Ăn uống",
        "points": 20000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium Services] Music box – Set trà chiều dành cho 2 khách tại La Fee Vert Bar – Hotel De l'Opera (13 – 18h)",
        "description": "Ăn uống",
        "points": 6500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium Services] Business Set Menu cho 04 khách bao gồm 01 chai rượu",
        "description": "Ăn uống",
        "points": 58000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium Service] Set trà chiều dành cho 2 khách tại Eastin Hotel & Residences Hanoi",
        "description": "Ăn uống",
        "points": 7950000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Oven D'or - Buffet trưa thứ 7 giành cho 01 khách",
        "description": "Ăn uống",
        "points": 11500000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Oven D'or - Buffet Sáng giành cho 01 khách",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Lobby Lounge - Set trà chiều hàng ngày cho 02 người",
        "description": "Ăn uống",
        "points": 8500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Oven D'or - Buffet trưa Chủ Nhật giành cho 01 khách",
        "description": "Ăn uống",
        "points": 14800000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Western Set menu sang trọng cho 01 người tại Nhà hàng Đức Bảo",
        "description": "Ăn uống",
        "points": 12000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Hemisphere - Premium Set Menu cho 01 khách",
        "description": "Ăn uống",
        "points": 16200000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Western Set menu cho 02 người tại Nhà hàng Đức Bảo",
        "description": "Ăn uống",
        "points": 14400000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Western Set menu đặc biệt cho 01 người tại Nhà hàng Đức Bảo",
        "description": "Ăn uống",
        "points": 24000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Japanese Set menu cho 02 người tại Nhà hàng Edo",
        "description": "Ăn uống",
        "points": 14400000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] TEPPANYAKI Set cho 01 người tại Nhà hàng Edo",
        "description": "Ăn uống",
        "points": 12000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] TEPPANYAKI Japanese Set cho 01 người tại Nhà hàng Edo",
        "description": "Ăn uống",
        "points": 7200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Luxury Japanese Set menu cho 01 người tại Nhà hàng Edo",
        "description": "Ăn uống",
        "points": 18000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Japanese Set menu cho 01 người tại Nhà hàng Edo",
        "description": "Ăn uống",
        "points": 12000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Special Japanese Set menu cho 01 người tại Nhà hàng Edo",
        "description": "Ăn uống",
        "points": 24000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Yoshinoya 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Yoshinoya 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Yoshinoya 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Yoshinoya 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Conservo - Japanese Breads & Café 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Yoshinoya 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Conservo - Japanese Breads & Café 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Conservo - Japanese Breads & Café 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Conservo - Japanese Breads & Café 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Set 01 - Set menu hải sản Nhật Bản đặc biệt dành cho 02 người tại Hatoyama",
        "description": "Ăn uống",
        "points": 39850000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Set 03 - Set menu hải sản Nhật Bản đặc biệt dành cho 02 người tại Hatoyama",
        "description": "Ăn uống",
        "points": 36170000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Set 02 - Set menu hải sản Nhật Bản đặc biệt dành cho 02 người tại Hatoyama",
        "description": "Ăn uống",
        "points": 39050000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Set 05 - Set menu hải sản Nhật Bản đặc biệt dành cho 04 người tại Hatoyama",
        "description": "Ăn uống",
        "points": 86330000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Set 04 - Set menu hải sản Nhật Bản đặc biệt dành cho 02 người tại Hatoyama",
        "description": "Ăn uống",
        "points": 38530000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Set 06 - Set menu hải sản Nhật Bản đặc biệt dành cho 04 người tại Hatoyama",
        "description": "Ăn uống",
        "points": 94280000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] An Đông Food Court 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Set 07 - Set menu hải sản Nhật Bản đặc biệt dành cho 04 người tại Hatoyama",
        "description": "Ăn uống",
        "points": 92040000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] An Đông Food Court 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] An Đông Food Court 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Café Central An Đông 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Café Central An Đông 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Café Central An Đông 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Ưu đãi Set Sashimi tổng hợp 8 loại",
        "description": "Ăn uống",
        "points": 5680000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Ưu đãi Set Sashimi tổng hợp 5 loại",
        "description": "Ăn uống",
        "points": 3610000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Ưu đãi Miyen Sushi High Tea Set",
        "description": "Ăn uống",
        "points": 4300000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Citi Station 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Ưu đãi Sushi High Tea Set D",
        "description": "Ăn uống",
        "points": 3610000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Citi Station 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Citi Station 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Citi Station 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Grand Castella 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Citi Station 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Grand Castella 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Bready 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Bready 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ô mai Hồng Lam 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ô mai Hồng Lam 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] BreadTalk 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] iSushi 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] iSushi 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Cowboy Jack's 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Cowboy Jack's 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] 37th Street 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] 37th Street 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Crystal Jade 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Crystal Jade 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Citi Station 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Citi Station 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hutong 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Vuvuzela Beerclub 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hutong 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Vuvuzela Beerclub 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gogi House 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gogi House 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Daruma 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ashima 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Daruma 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] K-pub 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ashima 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Manwah 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] K-pub 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shogun Japanese Street BBQ 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Manwah 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shogun Japanese Street BBQ 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Nét Huế 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] CoCo Ichibanya Việt Nam 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nét Huế 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] MARUKAME UDON 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] CoCo Ichibanya Việt Nam 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Yoshinoya 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] MARUKAME UDON 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Conservo - Japanese Breads & Café 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Yoshinoya 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Conservo - Japanese Breads & Café 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sumo Yakiniku 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sumo Yakiniku 20.000 đ",
        "description": "Ăn uống",
        "points": 200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Hải Sản 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Hải Sản 2.000.000 đ",
        "description": "Ăn uống",
        "points": 20000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Hải Sản 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nhà hàng Song Dương 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Nhà hàng Song Dương 2.000.000 đ",
        "description": "Ăn uống",
        "points": 20000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Nhà hàng Song Dương 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Nhà hàng Song Dương 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Nhà hàng Song Dương 1.500.000 đ",
        "description": "Ăn uống",
        "points": 15000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Hải Sản 800.000 đ",
        "description": "Ăn uống",
        "points": 8000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] HATOYAMA 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thế Giới Hải Sản 1.500.000 đ",
        "description": "Ăn uống",
        "points": 15000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] HATOYAMA 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] HATOYAMA 800.000 đ",
        "description": "Ăn uống",
        "points": 8000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] HATOYAMA 1.500.000 đ",
        "description": "Ăn uống",
        "points": 15000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] 01 set trà chiều dành cho 02 khách tại Whisper Bar & Lounge",
        "description": "Ăn uống",
        "points": 8400000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] HATOYAMA 2.000.000 đ",
        "description": "Ăn uống",
        "points": 20000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Take Eat Easy 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Grand Castella 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ô mai Hồng Lam 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Bready 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] BreadTalk 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Cowboy Jack's 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] iSushi 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Crystal Jade 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] 37th Street 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sumo Yakiniku 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Citi Station 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Vuvuzela Beerclub 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hutong 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Daruma 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Gogi House 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] K-pub 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Ashima 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Manwah 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Nét Huế 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shogun Japanese Street BBQ 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] MARUKAME UDON 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] CoCo Ichibanya Việt Nam 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Conservo - Japanese Breads & Café 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Yoshinoya 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] 01 hộp kem Bliss (Signature Collection)",
        "description": "Ăn uống",
        "points": 2650000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "[UrDeal] 01 hộp kem Bliss (Fruit Collection hoặc Classic Collection)",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "[UrDeal] Combo 03 hộp kem Bliss (gồm Classic Collection hoặc Fruit Collection)",
        "description": "Ăn uống",
        "points": 5900000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "[UrBox Premium Services] Buffet hải sản & tôm hùm không giới hạn cho 01 khách",
        "description": "Ăn uống",
        "points": 17600000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Combo 03 hộp kem Bliss (gồm 01 hộp kem Signature Collection và 02 hộp Classic Collection hoặc Fruit Collection)",
        "description": "Ăn uống",
        "points": 6500000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "[UrBox Premium Services] Buffet trưa All you can eat cho 01 khách",
        "description": "Ăn uống",
        "points": 3950000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium Services] Buffet hải sản cho 01 khách (kèm 01 con tôm hùm)",
        "description": "Ăn uống",
        "points": 11900000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria Combo Chicken  (03 Gà rán + 01 Khoai tây chiên M + 02 Pepsi M)",
        "description": "Ăn uống",
        "points": 1580000,
        "type": "Mass",
        "icon": "🍗"
    },
    {
        "name": "[UrBox Voucher] Lotteria Shake Potato (01 phần Khoai tây lắc)",
        "description": "Ăn uống",
        "points": 370000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] Union District Pizza & Grill 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Union District Pizza & Grill 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Union District Pizza & Grill 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Union District Pizza & Grill 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Union District Pizza & Grill 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Carpaccio 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Union District Pizza & Grill 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Carpaccio 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Carpaccio 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Carpaccio 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Carpaccio 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Au Lac Do Brazil 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Au Lac Do Brazil 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Au Lac Do Brazil 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Au Lac Do Brazil 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shri Restaurant & Lounge 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Au Lac Do Brazil 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shri Restaurant & Lounge 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shri Restaurant & Lounge 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shri Restaurant & Lounge 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Shri Restaurant & Lounge 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Spice World Hotpot 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Spice World Hotpot 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Spice World Hotpot 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Spice World Hotpot 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sushi Tei 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Spice World Hotpot 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sushi Tei 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Sushi Tei 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Sushi Tei 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Tib 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Sushi Tei 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "[UrBox Voucher] Tib 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Tib 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Tib 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Tib 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[E-voucher sản phẩm] KFC Combo Cơm Gà và Popcorn",
        "description": "Ăn uống",
        "points": 790000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Jumbo Seafood 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Jumbo Seafood 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Jumbo Seafood 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Jumbo Seafood 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Jumbo Seafood 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria Cheese chicken Set (2 miếng gà sốt phô mai + 1 Pepsi M)",
        "description": "Ăn uống",
        "points": 920000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria Soy bean Chicken Set (2 miếng gà sốt đậu + 1 Pepsi M)",
        "description": "Ăn uống",
        "points": 920000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria Bulgogi burger value (01 Bulgogi Burger + 01 Fried Chicken + 01 Pepsi (M))",
        "description": "Ăn uống",
        "points": 860000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria Shirmp Burger Value (01 Shrimp Burger + 01 Fried Chicken + 01 Pepsi (M))",
        "description": "Ăn uống",
        "points": 830000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria Combo Spaghetti ( 01 Mì Ý thịt bằm (S) + 01 Pepsi (M))",
        "description": "Ăn uống",
        "points": 460000,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "[UrBox Voucher] Lotteria Cheese Stick set ( 01 Cheese Stick + 1 Pepsi (M))",
        "description": "Ăn uống",
        "points": 470000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Lotteria H&S Chicken Rice Set ( 01 HS Chicken Rice + 01 Pepsi (M)",
        "description": "Ăn uống",
        "points": 570000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Chixmax 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Chixmax 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Chixmax 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Chixmax 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Chixmax 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Pizza 4P's 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Chixmax 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Pizza 4P's 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Pizza 4P's 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Pizza 4P's 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Voucher] Pizza 4P's 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍕"
    },
    {
        "name": "[UrBox Premium] Diva’s Lounge - High tea set dành cho 02 khách",
        "description": "Ăn uống",
        "points": 17000000,
        "type": "Premium",
        "icon": "☕"
    },
    {
        "name": "[UrBox Premium] Diva’s Lounge hoặc Nhà hàng Backstage - Set Cold cuts dành cho 01 khách",
        "description": "Ăn uống",
        "points": 9200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Backstage - Set menu 3 món dành cho 01 khách",
        "description": "Ăn uống",
        "points": 13800000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Gyu-Kaku Japanese BBQ 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Premium] Nhà hàng The Hudson Rooms - Set menu 3 món dành cho 01 khách",
        "description": "Ăn uống",
        "points": 13800000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Gyu-Kaku Japanese BBQ 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Gyu-Kaku Japanese BBQ 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Gyu-Kaku Japanese BBQ 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] Gyu-Kaku Japanese BBQ 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "[UrBox Voucher] On-Yasai Shabu Shabu 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] On-Yasai Shabu Shabu 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] On-Yasai Shabu Shabu 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] On-Yasai Shabu Shabu 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Le 17 Bistro - Set Dining dành cho 02 khách",
        "description": "Ăn uống",
        "points": 18000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] On-Yasai Shabu Shabu 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Viet Kitchen - Set ăn dành cho 04 khách",
        "description": "Ăn uống",
        "points": 54000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Viet Kitchen - Set ăn dành cho 02 khách",
        "description": "Ăn uống",
        "points": 28000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ming - Set menu single dành cho 01 khách",
        "description": "Ăn uống",
        "points": 8400000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Viet Kitchen - Bữa tối buffet hải sản dành cho 01 khách",
        "description": "Ăn uống",
        "points": 17000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Kabin - Set ăn dành cho 04 khách",
        "description": "Ăn uống",
        "points": 54000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Kabin - Set ăn dành cho 02 khách",
        "description": "Ăn uống",
        "points": 28000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ming - Set menu couple dành cho 02 khách",
        "description": "Ăn uống",
        "points": 33600000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ming - Set menu family dành cho 04 khách",
        "description": "Ăn uống",
        "points": 56400000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Song Hong Bar - Set trà chiều dành cho 02 khách",
        "description": "Ăn uống",
        "points": 5700000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Le 17 Bistro - Family set dành cho 04 khách",
        "description": "Ăn uống",
        "points": 56400000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Le 17 Bistro - Set Hi Tea dành cho 02 khách",
        "description": "Ăn uống",
        "points": 6900000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Le 17 Bistro - Couple set dành cho 02 khách",
        "description": "Ăn uống",
        "points": 33600000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Le 17 Bistro - Business set lunch dành cho 01 khách",
        "description": "Ăn uống",
        "points": 4400000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Mezz - Buffet trưa dành cho 01 khách",
        "description": "Ăn uống",
        "points": 8200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Mezz - Buffet hải sản dành cho 01 khách",
        "description": "Ăn uống",
        "points": 21000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Market Café hoặc Lobby lounge - Set trà chiều dành cho 02 khách",
        "description": "Ăn uống",
        "points": 7200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Solicious Shop - Bánh kem sinh nhật 20cm",
        "description": "Ăn uống",
        "points": 9400000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Market Café - Set menu dành cho 04 khách",
        "description": "Ăn uống",
        "points": 56400000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Market Café - Set âu 3 món dành cho 02 khách",
        "description": "Ăn uống",
        "points": 33600000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] KFC 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] KFC 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] KFC 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] KFC 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] KFC 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ly Club Hanoi - Couple set dining dành cho 02 khách",
        "description": "Ăn uống",
        "points": 32200000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ly Club Hanoi - Set business lunch dành cho 02 khách",
        "description": "Ăn uống",
        "points": 10600000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ly Club Hanoi - Family set dining dành cho 04 khách",
        "description": "Ăn uống",
        "points": 56400000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hanoi Vietnamese  - Set Vietnamese cao cấp cho 02 khách",
        "description": "Ăn uống",
        "points": 17500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hanoi Vietnamese  - Set Vietnamese Family cho 04 khách",
        "description": "Ăn uống",
        "points": 37000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hanoi Vietnamese  - Set Vietnamese sang trọng cho 02 khách",
        "description": "Ăn uống",
        "points": 26000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hanoi Vietnamese  - Set menu đồ chay cho 02 khách",
        "description": "Ăn uống",
        "points": 13000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Vietnamese Cuisine 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hanoi Vietnamese  - Set Vietnamese tiêu chuẩn cho 02 khách",
        "description": "Ăn uống",
        "points": 12000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Vietnamese Cuisine 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Vietnamese Cuisine 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Vietnamese Cuisine 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Vietnamese Cuisine 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet Premier 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet Premier 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet Premier 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet Premier 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Hoàng Yến Buffet Premier 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Stix Restaurant 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Stix Restaurant 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Stix Restaurant 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Stix Restaurant 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Sheraton - Ưu đãi Buffet Trưa Thứ 6 tại Sheraton Hanoi Hotel",
        "description": "Ăn uống",
        "points": 10530000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Stix Restaurant 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Sheraton - Ưu đãi Buffet Trưa Thứ 2 - Thứ 5 tại Sheraton Hanoi Hotel",
        "description": "Ăn uống",
        "points": 7155000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Sheraton - Ưu đãi Buffet Tối Thứ 2 - Thứ 5 tại Sheraton Hanoi Hotel",
        "description": "Ăn uống",
        "points": 12690000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Sheraton - Ưu đãi Buffet Trưa Thứ 7 tại Sheraton Hanoi Hotel",
        "description": "Ăn uống",
        "points": 12690000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Ưu đãi Sunday Brunch tại Sheraton Hanoi Hotel",
        "description": "Ăn uống",
        "points": 15840000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrDeal] Ưu đãi Buffet từ Tối Thứ 6 - Chủ Nhật tại Sheraton Hanoi Hotel",
        "description": "Ăn uống",
        "points": 15840000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Miyen - Japanese Fusion Cuisine 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Miyen - Japanese Fusion Cuisine 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Miyen - Japanese Fusion Cuisine 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Miyen - Japanese Fusion Cuisine 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Miyen - Japanese Fusion Cuisine 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Matsuri - Japanese Restaurant 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Matsuri - Japanese Restaurant 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Matsuri - Japanese Restaurant 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Matsuri - Japanese Restaurant 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Matsuri - Japanese Restaurant 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng buffet Saigon cafe -  Buffet hải sản cho 01 khách",
        "description": "Ăn uống",
        "points": 18000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Premium] Lobby Lounge - Set trà chiều cho 01 khách",
        "description": "Ăn uống",
        "points": 6500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Libai - Bữa trưa Dim Sum mỗi ngày cho 01 khách",
        "description": "Ăn uống",
        "points": 9000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Chảo Cá Trống Cơm 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "[UrBox Voucher] Chảo Cá Trống Cơm 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "[UrBox Voucher] Chảo Cá Trống Cơm 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "[UrBox Voucher] Chảo Cá Trống Cơm 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "[UrBox Voucher] Woomaster 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Chảo Cá Trống Cơm 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "[UrBox Voucher] Woomaster 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Woomaster 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Woomaster 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Mizumi Westlake - Set trà chiều cho 02 khách",
        "description": "Ăn uống",
        "points": 8000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Woomaster 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Mizumi Westlake - Set menu cao cấp kèm 02 ly rượu cho 02 khách",
        "description": "Ăn uống",
        "points": 34000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Mizumi Westlake - Set menu cao cấp kèm 02 nước ngọt cho 02 khách",
        "description": "Ăn uống",
        "points": 18000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Mizumi Westlake - Set menu family cao cấp gồm 02 ly rượu và 02 nước ngọt cho 04 khách",
        "description": "Ăn uống",
        "points": 45000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ý Opera - Set Family cao cấp cho 04 khách",
        "description": "Ăn uống",
        "points": 48000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ý Opera - Set menu sang trọng cho 02 khách",
        "description": "Ăn uống",
        "points": 18500000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ý Opera - Set menu cao cấp cho 02 khách",
        "description": "Ăn uống",
        "points": 34000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ý Opera - Set menu Âu cao cấp 3 món dành cho 01 khách",
        "description": "Ăn uống",
        "points": 20000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ý Opera - Set trà chiều cho 02 khách",
        "description": "Ăn uống",
        "points": 17000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Oven D'or - Buffet tối Thứ 6 - Chủ Nhật dành cho 01 người",
        "description": "Ăn uống",
        "points": 14800000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Oven D'or - Buffet trưa Thứ 6 dành cho 01 người",
        "description": "Ăn uống",
        "points": 9500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Pallete - Set trà chiều dành cho 02 khách",
        "description": "Ăn uống",
        "points": 6300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Pallete - Set menu cao cấp gồm 02 ly rượu vang cho 02 khách",
        "description": "Ăn uống",
        "points": 34000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Pallete - Set menu cao cấp gồm 02 nước ngọt cho 02 khách",
        "description": "Ăn uống",
        "points": 18000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Lộc-ally - Set menu 3 món Âu cao cấp cho 01 khách",
        "description": "Ăn uống",
        "points": 17500000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Pallete - Set menu cao cấp gồm 02 ly rượu vang và 02 nước ngọt cho 02 người lớn và 02 trẻ em",
        "description": "Ăn uống",
        "points": 51000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Lộc-ally - Set menu Âu sang trọng dành cho 02 khách kèm 2 ly rượu",
        "description": "Ăn uống",
        "points": 34000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Lộc-ally - Set menu Family cho 04 khách",
        "description": "Ăn uống",
        "points": 48000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Văn's Lounge - Set trà chiều dành cho 02 khách",
        "description": "Ăn uống",
        "points": 9000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Yi Ling Ling - Set menu Âu sang trọng dành cho 01 khách",
        "description": "Ăn uống",
        "points": 9500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Lobby Cafe - Set trà chiều dành cho 02 khách",
        "description": "Ăn uống",
        "points": 7500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Harbor -Buffet sáng dành cho 01 khách",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Viet Kitchen - Buffet hải sản kèm đồ uống không giới hạn dành cho 01 khách (Thứ 6 - CN)",
        "description": "Ăn uống",
        "points": 16000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Harbor - Set menu trưa/tối cho 02 khách",
        "description": "Ăn uống",
        "points": 18500000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng La Rive Gauche - Set menu Âu sang trọng dành cho 01 khách",
        "description": "Ăn uống",
        "points": 9600000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Kabin - Set Dimsum All you can eat dành cho 01 khách",
        "description": "Ăn uống",
        "points": 9500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Mad Cow - Set menu sang trọng gồm 2 ly rượu cho 02 khách",
        "description": "Ăn uống",
        "points": 34000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng La Rive Gauche - Set menu Âu cao cấp dành cho 01 khách",
        "description": "Ăn uống",
        "points": 18000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Mad Cow - Set menu Family dành cho 04 khách",
        "description": "Ăn uống",
        "points": 48000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Café Lautrec - Buffet trưa dành cho 01 khách (Thứ 2 - Thứ 6)",
        "description": "Ăn uống",
        "points": 7300000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Mad Cow - Set menu Âu dành cho 01 khách",
        "description": "Ăn uống",
        "points": 9500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Sajang BBQ - Buffet Gold dành cho 01 khách",
        "description": "Ăn uống",
        "points": 4500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Café Lautrec - Đại tiệc hải sản tối thứ 7 dành cho 01 khách",
        "description": "Ăn uống",
        "points": 10500000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Sajang BBQ - Buffet Diamond dành cho 01 khách",
        "description": "Ăn uống",
        "points": 6600000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Sajang BBQ - Buffet Saphire dành cho 01 khách",
        "description": "Ăn uống",
        "points": 5500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Mak Mak Thai 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Mak Mak Thai 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Mak Mak Thai 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Mak Mak Thai 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Mak Mak Thai 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Mak Mak Thai 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Pallete - Asian set menu bao gồm 01 đồ uống trái cây tươi dành cho 01 khách",
        "description": "Ăn uống",
        "points": 9200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Café Promenade - Đại tiệc buffet trưa và miễn phí vào bể bơi dành cho 01 khách",
        "description": "Ăn uống",
        "points": 6500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Pallete - Buffet sáng cao cấp cho 01 khách",
        "description": "Ăn uống",
        "points": 4000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Pallete - Western set menu bao gồm 01 đồ uống trái cây tươi dành cho 01 khách",
        "description": "Ăn uống",
        "points": 9200000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Coco Saigon - Set Cold Cut & Cheese (bao gồm đồ uống) dành cho 02 khách",
        "description": "Ăn uống",
        "points": 14400000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Coco Saigon -  Set menu Couple Dining (không bao gồm đồ uống) dành cho 02 khách",
        "description": "Ăn uống",
        "points": 19200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Coco Saigon - Set Cold Cut & Cheese (không bao gồm đồ uống) dành cho 02 khách",
        "description": "Ăn uống",
        "points": 7200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Coco Saigon -  Set menu Family Dining dành cho 04 khách",
        "description": "Ăn uống",
        "points": 49500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Coco Saigon -  Set menu Couple Dining (bao gồm đồ uống) dành cho 02 khách",
        "description": "Ăn uống",
        "points": 34500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Bellissimo Restaurant -  Set menu The Memory dành cho 02 khách",
        "description": "Ăn uống",
        "points": 11000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Bellissimo Restaurant -  Set menu The Joy dành cho 02 khách",
        "description": "Ăn uống",
        "points": 6500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Bellissimo Restaurant -  Set menu The Love dành cho 02 khách",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Nam Phương Restaurant - Asian Set menu dành cho 02 khách",
        "description": "Ăn uống",
        "points": 9600000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Bellissimo Restaurant - Set trà chiều Silk Path Tea O'clock dành cho 02 khách",
        "description": "Ăn uống",
        "points": 4900000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Nam Phương Restaurant - Western Set menu dành cho 02 khách",
        "description": "Ăn uống",
        "points": 10800000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Nam Phương Restaurant - Set Trà chiều dành cho 02 khách",
        "description": "Ăn uống",
        "points": 4200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Saigon Vietnamese - Set menu Vietnamese no.4 cho 02 khách",
        "description": "Ăn uống",
        "points": 11000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Saigon Vietnamese - Set menu Vietnamese no.3 cho 02 khách",
        "description": "Ăn uống",
        "points": 9000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Saigon Vietnamese - Set menu Vietnamese no.6 cho 02 khách",
        "description": "Ăn uống",
        "points": 15000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Saigon Vietnamese - Set menu Vietnamese no.5 cho 02 khách",
        "description": "Ăn uống",
        "points": 13000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Café Promenade - Buffet trưa dành cho 01 trẻ em",
        "description": "Ăn uống",
        "points": 3900000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Saigon Vietnamese - Set menu Vietnamese no.7 cho 02 khách",
        "description": "Ăn uống",
        "points": 18000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Café Promenade - Buffet tối trong tuần (CN - thứ 5) dành cho 01 người lớn",
        "description": "Ăn uống",
        "points": 8000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Café Promenade - Buffet tối cuối tuần (Thứ 6 - Thứ 7) dành cho 01 người lớn",
        "description": "Ăn uống",
        "points": 14980000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Café Promenade - Buffet tối trong tuần (CN - thứ 5) dành cho 01 trẻ em",
        "description": "Ăn uống",
        "points": 4800000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Đức Bảo Gartenstadt - Set menu dành cho 02 khách",
        "description": "Ăn uống",
        "points": 8200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Café Promenade - Buffet tối cuối tuần (Thứ 6 - Thứ 7) dành cho 01 trẻ em",
        "description": "Ăn uống",
        "points": 8980000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Đức Bảo Gartenstadt - Set menu dành cho 03 khách",
        "description": "Ăn uống",
        "points": 12000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ngân Đình Chinese Restaurant - Set menu 01 dành cho 02 khách",
        "description": "Ăn uống",
        "points": 18900000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Đức Bảo Gartenstadt - Set menu dành cho 04 khách",
        "description": "Ăn uống",
        "points": 16700000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ngân Đình Chinese Restaurant - Set menu 02 dành cho 02 khách",
        "description": "Ăn uống",
        "points": 23700000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng EDO Japanese Restaurant - Set menu 02 dành cho 02 khách",
        "description": "Ăn uống",
        "points": 23800000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng EDO Japanese Restaurant - Set menu 01 dành cho 02 khách",
        "description": "Ăn uống",
        "points": 16512000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Pacifica - Buffet tối dành cho 01 khách",
        "description": "Ăn uống",
        "points": 9200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng EDO Japanese Restaurant - Set menu 03 dành cho 02 khách",
        "description": "Ăn uống",
        "points": 26000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng La Rive Gauche -  Set Friday BBQ Seafood Buffet cho 01 khách",
        "description": "Ăn uống",
        "points": 9000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Pacifica - Buffet trưa dành cho 01 khách",
        "description": "Ăn uống",
        "points": 6900000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Golden Dragon -  Tiệc Buffet Trung Hoa và Dim Sum cuối tuần cho 01 khách",
        "description": "Ăn uống",
        "points": 5700000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Golden Dragon -  Tiệc Dim Sum Ăn thỏa thích cho 01 khách",
        "description": "Ăn uống",
        "points": 4700000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Grand Mercure Danang - Trà chiều cho 02 khách (Sparkling Afternoon Tea)",
        "description": "Ăn uống",
        "points": 7500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Premium] Grand Mercure Danang - Trà chiều cho 02 khách (Grand Afternoon Tea)",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Veranda Vietnamese - Set menu 4 món tự chọn dành cho 2 khách",
        "description": "Ăn uống",
        "points": 7200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Veranda Vietnamese - Mẹt khai vị 9 món \"Xin chào Việt Nam\" dành cho 2 khách",
        "description": "Ăn uống",
        "points": 5800000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Galbi House 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Galbi House 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Galbi House 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Ngân Đình Chinese Restaurant - Set menu 03 dành cho 02 khách",
        "description": "Ăn uống",
        "points": 32000000,
        "type": "Premium",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Galbi House 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hoian Vietnamese  - Set menu Vietnamese (301) cao cấp cho 02 khách",
        "description": "Ăn uống",
        "points": 7200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hoian Vietnamese  - Set menu Vietnamese (401) cao cấp cho 02 khách",
        "description": "Ăn uống",
        "points": 9600000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hoian Vietnamese  - Set menu Vietnamese (351) cao cấp cho 02 khách",
        "description": "Ăn uống",
        "points": 8600000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hoian Vietnamese  - Set menu Vietnamese (551) cao cấp cho 02 khách",
        "description": "Ăn uống",
        "points": 13200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hoian Vietnamese  - Set menu Vietnamese (501) cao cấp cho 02 khách",
        "description": "Ăn uống",
        "points": 12000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Gia Thiện Hội An - Set menu Cơm Nhà (161) cho 02 khách",
        "description": "Ăn uống",
        "points": 3900000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Home Hoian Vietnamese  - Set buffet All You Can Eat cao cấp cho 01 khách",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Gia Thiện Hội An - Set menu Cơm Nhà (191) cho 02 khách",
        "description": "Ăn uống",
        "points": 4600000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Gia Thiện Hội An - Set menu Cơm Nhà (171) cho 02 khách",
        "description": "Ăn uống",
        "points": 4100000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Gia Thiện Hội An - Set menu Cơm Nhà (211) cho 02 khách",
        "description": "Ăn uống",
        "points": 5100000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Gia Thiện Hội An - Set menu Cơm Nhà (251) cho 02 khách",
        "description": "Ăn uống",
        "points": 6000000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Gia Thiện Hội An - Set menu Cơm Nhà (231) cho 02 khách",
        "description": "Ăn uống",
        "points": 5600000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Saju Sushi & BBQ - Set Buffet Dayamondo dành cho 01 khách",
        "description": "Ăn uống",
        "points": 6500000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Gia Thiện Hội An - Set menu All You Can Eat cho 02 khách",
        "description": "Ăn uống",
        "points": 6800000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Majesty - Set buffet trưa (gồm beer tươi không giới hạn) dành cho 01 khách",
        "description": "Ăn uống",
        "points": 7400000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng F29 - Set Happy Hour (gồm beer tươi không giới hạn) dành cho 01 khách",
        "description": "Ăn uống",
        "points": 5100000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng F29 - Set trà chiều Time To Chill dành cho 02 khách",
        "description": "Ăn uống",
        "points": 6900000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Premium] Nhà hàng Golden Palace - Set Buffet Dimsum trưa dành cho 01 khách",
        "description": "Ăn uống",
        "points": 6200000,
        "type": "Mass",
        "icon": "🍽️"
    },
    {
        "name": "[UrBox Voucher] Thai Market 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thai Market 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thai Market 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thai Market 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thai Market 300.000 đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thai Market 2.000.000 đ",
        "description": "Ăn uống",
        "points": 20000000,
        "type": "Premium",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Thai Market 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Vietravel 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vietravel 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vietravel 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vietravel 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vietravel 2.000.000 đ",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vietravel 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 1 vé Sunworld Fansipan Legend - Combo Cáp Treo Fansipan và Vé Một ray Mường Hoa - vé trẻ em",
        "description": "Giải Trí",
        "points": 7000000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] 1 vé Sunworld Fansipan Legend - Combo Cáp Treo Fansipan và Vé Một ray Mường Hoa - vé người lớn",
        "description": "Giải Trí",
        "points": 9500000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "[UrBox Voucher] 01 vé VinWonders Phú Quốc - vé trẻ em hoặc người cao tuổi",
        "description": "Giải Trí",
        "points": 7100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 vé VinWonders Phú Quốc - vé người lớn",
        "description": "Giải Trí",
        "points": 9500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 vé Safari Phú Quốc - vé trẻ em hoặc người cao tuổi",
        "description": "Giải Trí",
        "points": 4900000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 vé Safari Phú Quốc - vé người lớn",
        "description": "Giải Trí",
        "points": 6500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 vé Combo 02 khu: VinWonders và Safari Phú Quốc - vé trẻ em hoặc người cao tuổi",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 vé Combo 02 khu: VinWonders và Safari Phú Quốc - vé người lớn",
        "description": "Giải Trí",
        "points": 13500000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 Vé vào cổng & đưa đón khứ hồi Cano VinWonders Nha Trang - vé trẻ em hoặc người cao tuổi",
        "description": "Giải Trí",
        "points": 6000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 Vé vào cổng & đưa đón khứ hồi Cano VinWonders Nha Trang - vé người lớn",
        "description": "Giải Trí",
        "points": 8000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 Vé VinWonders Nam Hội An - vé trẻ em hoặc người cao tuổi",
        "description": "Giải Trí",
        "points": 4500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] 01 Vé VinWonders Nam Hội An - vé người lớn",
        "description": "Giải Trí",
        "points": 6000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vietravel 5.000.000 đ",
        "description": "Giải Trí",
        "points": 50000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vietravel 10.000.000 đ",
        "description": "Giải Trí",
        "points": 100000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Mã nạp xu Tiki 50.000 đ",
        "description": "Dịch vụ",
        "points": 500000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Mã nạp xu Tiki 500.000 đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Mã nạp xu Tiki 100.000 đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Mã nạp xu Tiki 200.000 đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Mã nạp xu Tiki 1.000.000 đ",
        "description": "Dịch vụ",
        "points": 10000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Mã nạp xu Tiki 30.000 đ",
        "description": "Dịch vụ",
        "points": 300000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Mã nạp xu Tiki 400.000 đ",
        "description": "Dịch vụ",
        "points": 4000000,
        "type": "Mass",
        "icon": "🛒"
    },
    {
        "name": "[UrBox Voucher] Con Cưng 20.000 đ",
        "description": "Giải Trí",
        "points": 200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Con Cưng 30.000 đ",
        "description": "Giải Trí",
        "points": 300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vascara 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vascara 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vascara 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vascara 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Canifa 100.000 đ",
        "description": "Giải Trí",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Canifa 50.000 đ",
        "description": "Giải Trí",
        "points": 500000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Canifa 500.000 đ",
        "description": "Giải Trí",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Canifa 200.000 đ",
        "description": "Giải Trí",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Canifa 2.000.000 đ",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Canifa 1.000.000 đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Vascara 3.000.000 đ",
        "description": "Giải Trí",
        "points": 30000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Canifa 3.000.000 đ",
        "description": "Giải Trí",
        "points": 30000000,
        "type": "Premium",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Canifa 300.000 đ",
        "description": "Giải Trí",
        "points": 3000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "[UrBox Voucher] Phúc Long 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Phúc Long 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Phúc Long 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Phúc Long 30.000 đ",
        "description": "Ăn uống",
        "points": 300000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Dolphy Cafe 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Phúc Long 10.000 đ",
        "description": "Ăn uống",
        "points": 100000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Dolphy Cafe 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Dolphy Cafe 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Dolphy Cafe 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Dolphy Cafe 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 50.000 đ",
        "description": "Ăn uống",
        "points": 500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 200.000 đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 100.000 đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 250.000 đ",
        "description": "Ăn uống",
        "points": 2500000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 500.000 đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "[UrBox Voucher] Kichi Kichi 1.000.000 đ",
        "description": "Ăn uống",
        "points": 10000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Thẻ nạp Mobifone 10.000VND",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Mobifone 20.000VND",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Mobifone 30.000VND",
        "description": "Nạp Thẻ",
        "points": 300000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Mobifone 50.000VND",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Mobifone 100.000VND",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp VinaPhone 50.000VND",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp VinaPhone 100.000VND",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ Data Viettel [2GB 1 ngày] ST10KDS",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data Viettel [500MB 1 ngày] ST5KDS",
        "description": "Nạp Thẻ",
        "points": 50000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data Viettel [3GB 3 ngày] ST15KDS",
        "description": "Nạp Thẻ",
        "points": 150000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data Viettel [7GB 7 ngày] ST30KDS",
        "description": "Nạp Thẻ",
        "points": 300000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data Viettel [3GB 3 giờ] G3DS",
        "description": "Nạp Thẻ",
        "points": 90000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data Viettel [1GB 7 ngày] 1G7N",
        "description": "Nạp Thẻ",
        "points": 170000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data Viettel [2GB 7 ngày] 2G7N",
        "description": "Nạp Thẻ",
        "points": 290000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data Viettel [3GB 7 ngày] 3G7N",
        "description": "Nạp Thẻ",
        "points": 380000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data Viettel [500MB/ngày, 30 ngày] ST70KDS",
        "description": "Nạp Thẻ",
        "points": 700000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data Viettel [1GB/ngày, 30 ngày] ST90KDS",
        "description": "Nạp Thẻ",
        "points": 900000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data VinaPhone [1,2GB 30 ngày] VNP20",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data VinaPhone [3GB 30 ngày] VNP50",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data VinaPhone [5GB 30 ngày] VNP70",
        "description": "Nạp Thẻ",
        "points": 700000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data VinaPhone [8GB 30 ngày] VNP100",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data VinaPhone [50MB 30 ngày] VNP50MB",
        "description": "Nạp Thẻ",
        "points": 15000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data VinaPhone [100MB 30 ngày] VNP100MB",
        "description": "Nạp Thẻ",
        "points": 30000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data VinaPhone [150MB 30 ngày] VNP150MB",
        "description": "Nạp Thẻ",
        "points": 45000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data VinaPhone [250MB 30 ngày] VNP250MB",
        "description": "Nạp Thẻ",
        "points": 75000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data VinaPhone [500MB 30 ngày] VNP500MB",
        "description": "Nạp Thẻ",
        "points": 150000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ nạp Viettel  20.000VND",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Viettel  30.000VND",
        "description": "Nạp Thẻ",
        "points": 300000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Viettel  50.000VND",
        "description": "Nạp Thẻ",
        "points": 500000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ nạp Viettel  100.000VND",
        "description": "Nạp Thẻ",
        "points": 1000000,
        "type": "Mass",
        "icon": "💳"
    },
    {
        "name": "Thẻ Data MobiFone [50MB 24 giờ] DC1",
        "description": "Nạp Thẻ",
        "points": 10000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data MobiFone [100MB 24 giờ] DC2",
        "description": "Nạp Thẻ",
        "points": 20000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data MobiFone [150MB 24 giờ] DC3",
        "description": "Nạp Thẻ",
        "points": 30000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data MobiFone [250MB 24 giờ] DC5",
        "description": "Nạp Thẻ",
        "points": 50000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data MobiFone [1.000MB 10 ngày] DC10",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data MobiFone [1.400MB 10 ngày] DataQT14",
        "description": "Nạp Thẻ",
        "points": 140000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data MobiFone [1.500MB 10 ngày] DC20",
        "description": "Nạp Thẻ",
        "points": 200000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data MobiFone [2.800MB 10 ngày] DataQT28",
        "description": "Nạp Thẻ",
        "points": 280000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data MobiFone [4.000MB 20 ngày] DataQT42",
        "description": "Nạp Thẻ",
        "points": 420000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Thẻ Data MobiFone [5.000MB 20 ngày] DataQT56",
        "description": "Nạp Thẻ",
        "points": 560000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "SBJ Quà Tặng 1.000.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "SBJ Quà Tặng 500.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "SBJ Quà Tặng 200.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "SBJ Trang Sức 1.000.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 10000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "SBJ Trang Sức 500.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 5000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "SBJ Trang Sức 200.000đ",
        "description": "Thời trang & Làm đẹp",
        "points": 2000000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Thẻ Data Viettel [2GB 1 ngày] ST10KDS",
        "description": "Nạp Thẻ",
        "points": 100000,
        "type": "Mass",
        "icon": "📞"
    },
    {
        "name": "Liti Florist 500.000đ",
        "description": "Dịch vụ",
        "points": 5000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Liti Florist 200.000đ",
        "description": "Dịch vụ",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Liti Florist 100.000đ",
        "description": "Dịch vụ",
        "points": 1000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Voucher tặng ngay thẻ hội viên BBC hạng thẻ Emerald và 500 điểm thưởng tại BamBoo Club",
        "description": "Nghỉ Dưỡng",
        "points": 50000,
        "type": "Mass",
        "icon": "🏖️"
    },
    {
        "name": "Voucher giảm giá 1.000.000đ áp dụng mua sản phẩm tại Thương hiệu Sương Mai Thái Nguyên",
        "description": "Dịch vụ",
        "points": 90000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Voucher giảm giá 500.000đ áp dụng mua sản phẩm tại thương hiệu Sương Mai",
        "description": "Dịch vụ",
        "points": 90000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Voucher giảm giá 200.000đ áp dụng mua sản phẩm tại Thương hiệu Sương Mai Thái Nguyên",
        "description": "Dịch vụ",
        "points": 90000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Voucher giảm giá 100.000đ áp dụng mua sản phẩm tại Thương hiệu Sương Mai Thái Nguyên",
        "description": "Dịch vụ",
        "points": 90000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Phòng chờ Sông Hồng Premium Lounge Quốc nội tại sân bay Nội Bài - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 2125000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ Sông Hồng Premium Lounge & Bar Quốc tế tại sân bay Nội Bài - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 3750000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ Rose Lounge Quốc Tế Sân bay Tân Sơn Nhất - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 4725000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ Sun Coast Lounge Quốc tế tại Sân bay Cam Ranh - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 3750000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Phòng chờ Le Saigonnais Quốc Nội tại Sân bay Tân Sơn Nhất - Vé trẻ em",
        "description": "Nghỉ Dưỡng",
        "points": 2325000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Yutang 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Yutang 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Yutang 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Kichi-Kichi 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Kichi-Kichi 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Kichi-Kichi 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "K-pub 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "K-pub 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "iSushi 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "Hutong 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Hutong 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Vuvuzela 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Vuvuzela 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Vuvuzela 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Sumo BBQ 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Sumo BBQ 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Shogun 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Shogun 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Shogun 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Sumo BBQ 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍖"
    },
    {
        "name": "Hệ thống Golden Gate 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Dealtoday Booking Golf 3.000.000đ",
        "description": "Giải Trí",
        "points": 30000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "Dealtoday Booking Golf 1.000.000đ",
        "description": "Giải Trí",
        "points": 10000000,
        "type": "Mass",
        "icon": "⛳"
    },
    {
        "name": "Dealtoday Booking Golf 2.000.000đ",
        "description": "Giải Trí",
        "points": 20000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "Dealtoday Booking Golf 5.000.000đ",
        "description": "Giải Trí",
        "points": 50000000,
        "type": "Premium",
        "icon": "⛳"
    },
    {
        "name": "Gogi House 300.000đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Gogi House 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Gogi House 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Gogi House 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Manwah 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Manwah 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Manwah 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "iSushi 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍣"
    },
    {
        "name": "Ashima 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Hutong 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Ashima 300.000đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Ashima 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Shogun 300.000đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Ashima 100.000đ",
        "description": "Ăn uống",
        "points": 1000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Hệ thống Golden Gate 500.000đ",
        "description": "Ăn uống",
        "points": 5000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Hệ thống Golden Gate 300.000đ",
        "description": "Ăn uống",
        "points": 3000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Hệ thống Golden Gate 200.000đ",
        "description": "Ăn uống",
        "points": 2000000,
        "type": "Mass",
        "icon": "🍔"
    },
    {
        "name": "Bàn ủi hơi nước đứng Philips GC518",
        "description": "Quà vật lý",
        "points": 261197003799999,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi chiên không dầu Philips HD9200/90",
        "description": "Quà vật lý",
        "points": 281787028,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bàn ủi khô Philips HD1172",
        "description": "Quà vật lý",
        "points": 449399506,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy hút bụi có hộc chứa Philips FC9350",
        "description": "Quà vật lý",
        "points": 331101019,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Máy cạo râu Philips PQ206",
        "description": "Quà vật lý",
        "points": 461750494,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình đun siêu tốc Philips HD9303",
        "description": "Quà vật lý",
        "points": 663499657999999,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi chiên không dầu Philips HD9650",
        "description": "Quà vật lý",
        "points": 8296669886,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bàn ủi hơi nước Philips GC1740",
        "description": "Quà vật lý",
        "points": 722049772,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy sấy tóc Philips BHD350/10",
        "description": "Quà vật lý",
        "points": 95300032,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy đánh trứng cầm tay Philips HR3705/20",
        "description": "Quà vật lý",
        "points": 843999734,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay cầm tay Philips HR2531/00",
        "description": "Quà vật lý",
        "points": 82405019,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy vắt cam BlueStone CJB-1127",
        "description": "Quà vật lý",
        "points": 444049544,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay thịt Philips HR1393",
        "description": "Quà vật lý",
        "points": 919049582,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy xay cầm tay Philips HR2534/00",
        "description": "Quà vật lý",
        "points": 1004550266,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy ép trái cây Philips HR1811",
        "description": "Quà vật lý",
        "points": 157132036,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay sinh tố Philips HR2222/00",
        "description": "Quà vật lý",
        "points": 1617320456,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy cắt lông mũi showsee C1",
        "description": "Quà vật lý",
        "points": 2101000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn chải đánh răng điện -T100",
        "description": "Quà vật lý",
        "points": 2731000,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Cân scale gen 2 Xiaomi XMTZC04HM bản quốc tế",
        "description": "Quà vật lý",
        "points": 482050095,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn chải đánh răng điện xiaomi T300",
        "description": "Quà vật lý",
        "points": 5890000,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Cây lau nhà phun nước Deerma TB500",
        "description": "Quà vật lý",
        "points": 40710045,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy hút bụi Deerma DX900",
        "description": "Quà vật lý",
        "points": 84550019,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Máy hút bụi Deerma DX700S",
        "description": "Quà vật lý",
        "points": 940500095,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Máy hút bụi Deerma DX115C",
        "description": "Quà vật lý",
        "points": 65550038,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Máy phun sương tạo ẩm Deerma F600",
        "description": "Quà vật lý",
        "points": 70500036,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy hút bụi nệm Deerma CM800",
        "description": "Quà vật lý",
        "points": 15895500,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Camera giám sát IP Xiaomi Imilab A1 bản quốc tế",
        "description": "Quà vật lý",
        "points": 10390000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cân điện tử thông minh Xiaomi 2 Body Fat",
        "description": "Quà vật lý",
        "points": 7550003,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Bàn chải sóng âm điện Flyco FT7105VN",
        "description": "Quà vật lý",
        "points": 150460341,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Hộp cơm điện đa năng xách tay Joyoung F-20Z602B",
        "description": "Quà vật lý",
        "points": 6041000,
        "type": "Mass",
        "icon": "🍱"
    },
    {
        "name": "Máy hút bụi Electrolux EC31-2BB",
        "description": "Quà vật lý",
        "points": 279866038,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Máy hút bụi Electrolux PQ91-3BW",
        "description": "Quà vật lý",
        "points": 8735119715,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Bàn ủi Philips GC487/89",
        "description": "Quà vật lý",
        "points": 3205599962,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi chiên Philips HD9216",
        "description": "Quà vật lý",
        "points": 3956840228,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy xay sinh tố Philips HR2223/00",
        "description": "Quà vật lý",
        "points": 207158048,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Nồi cơm điện cao tần Midea MB-HS5007",
        "description": "Quà vật lý",
        "points": 2993640152,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Tông đơ hớt tóc Flyco FC5809VN",
        "description": "Quà vật lý",
        "points": 5741500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nước Hoa Nữ Carolina Herrera 212 VIP 30ml",
        "description": "Quà vật lý",
        "points": 15520000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Purmi - Nhà ở thú cưng",
        "description": "Quà vật lý",
        "points": 15221125,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Purmi - Lồng vận chuyển FC3000 - Màu hồng",
        "description": "Quà vật lý",
        "points": 6550000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Purmi - Khay vệ sinh cho mèo cỡ nhỏ - Màu xám",
        "description": "Quà vật lý",
        "points": 4250000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Purmi - Bình nước kết hợp bát ăn không khấc - Màu kem",
        "description": "Quà vật lý",
        "points": 2950000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Purmi - Bình nước kết hợp bát ăn có khấc - Màu hồng",
        "description": "Quà vật lý",
        "points": 3560000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Purmi - Khay vệ sinh lưới cho chó - Màu xám",
        "description": "Quà vật lý",
        "points": 3800000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Purmi - Miếng lót vệ sinh cho chó 50 miếng 40*50mm",
        "description": "Quà vật lý",
        "points": 3695000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "ACRO PET- Cát vệ sinh đậu phụ - hương Oải Hương 5L",
        "description": "Quà vật lý",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "ACRO PET- Cát vệ sinh đậu phụ - hương Trà Xanh 5L",
        "description": "Quà vật lý",
        "points": 2000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình Nước Mini Lohas with Straw",
        "description": "Quà vật lý",
        "points": 4095000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nước hoa Karl Lagerfeld Bois De Yuzu Edt 50Ml",
        "description": "Quà vật lý",
        "points": 11113200,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Karl Lagerfeld Fleur D'Orchidee Edp 50Ml",
        "description": "Quà vật lý",
        "points": 11113200,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Kenzo Flower By Kenzo Edp 30Ml",
        "description": "Quà vật lý",
        "points": 15424200,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Kenzo FBK Poppy Bouquet EDP 30ml",
        "description": "Quà vật lý",
        "points": 14849400,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Kenzo FBK Poppy Bouquet EDP 50ml",
        "description": "Quà vật lý",
        "points": 21555400,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Mont Blanc Legend Edt 30Ml",
        "description": "Quà vật lý",
        "points": 13029200,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Mont Blanc Legend Edt 50Ml",
        "description": "Quà vật lý",
        "points": 18298200,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Caudalie Nước Tẩy Trang Vinoclean Micellar Cleansing Water 200ml",
        "description": "Quà vật lý",
        "points": 6565000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Caudalie Xịt Khoáng Grape Water 200ml",
        "description": "Quà vật lý",
        "points": 5235000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Caudalie Kem Dưỡng Cấp Nước Dạng Gel Vinosource-Hydra Grape 50ml",
        "description": "Quà vật lý",
        "points": 10080000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Thức ăn cho chó trưởng thành Classic Pets vị thịt bò - 2kg",
        "description": "Quà vật lý",
        "points": 2230000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thức ăn cho chó trưởng thành Smartheart vị thịt bò 1.5kg",
        "description": "Quà vật lý",
        "points": 1940000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chảo chiên Tefal Sensations - 26cm (H9100514)",
        "description": "Quà vật lý",
        "points": 67254981,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo chiên Tefal Sensations - 28cm (H9100614)",
        "description": "Quà vật lý",
        "points": 644049525,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chiên không dầu Tefal EY401D15",
        "description": "Quà vật lý",
        "points": 4803239886,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chiên không dầu Tefal EY701D15",
        "description": "Quà vật lý",
        "points": 587204038,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chống dính Tefal Day By Day 20cm (G1434406)",
        "description": "Quà vật lý",
        "points": 67254981,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chống dính thân cao Tefal Day By Day 22cm(G1436105)",
        "description": "Quà vật lý",
        "points": 748549525,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Hộp cơm giữ nhiệt Tiger LWU-B200",
        "description": "Quà vật lý",
        "points": 1358570285,
        "type": "Mass",
        "icon": "🍱"
    },
    {
        "name": "Phích giữ nhiệt Tiger MAA-A302",
        "description": "Quà vật lý",
        "points": 2059309848,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dụng cụ xay thực phẩm Turbo Chopper",
        "description": "Quà vật lý",
        "points": 12164250,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Thức ăn cho mèo Me-O vị hải sản 1.2kg",
        "description": "Quà vật lý",
        "points": 1930000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thức ăn cho mèo Me-O vị cá ngừ 1.2kg",
        "description": "Quà vật lý",
        "points": 1930000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thức ăn cho mèo Me-O vị cá thu 1.2kg",
        "description": "Quà vật lý",
        "points": 1930000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo sách Dino bướng bỉnh",
        "description": "Quà vật lý",
        "points": 3728000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "Combo sách Bác sĩ Kính Coong",
        "description": "Quà vật lý",
        "points": 3690000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "Combo sách Lật lật, mở mở, bé học an toàn",
        "description": "Quà vật lý",
        "points": 3500000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "Combo Sách Phát triển Trí thông minh Ngôn ngữ (9c/bộ)",
        "description": "Quà vật lý",
        "points": 3452500,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "Combo sách Chúng mình là bạn thân (8c)",
        "description": "Quà vật lý",
        "points": 3006000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "Combo truyện tranh: Những cuộc phiêu lưu của chuột Mooty (5c/bộ)",
        "description": "Quà vật lý",
        "points": 3001250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy làm tỏi đenTiross TS904",
        "description": "Quà vật lý",
        "points": 152302038,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Kẹp nướng sandwich Tiross TS513",
        "description": "Quà vật lý",
        "points": 86499948,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy cạo râu Flyco 2 lưỡi kép chống thấm nước FS888VN",
        "description": "Quà vật lý",
        "points": 4241000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Máy cạo râu Flyco 2 lưỡi kép chống thấm nước FS879VN",
        "description": "Quà vật lý",
        "points": 5010500,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Máy cạo râu Flyco 3 lưỡi kép chống thấm nước FS197VN",
        "description": "Quà vật lý",
        "points": 5321000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Máy cạo râu Flyco 3 lưỡi kép chống thấm nước FS317VN",
        "description": "Quà vật lý",
        "points": 5591000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Máy cạo râu Flyco 3 lưỡi kép chống thấm nước FS198VN",
        "description": "Quà vật lý",
        "points": 6941000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Máy Xay Sinh Tố BlueStone BLB-5336",
        "description": "Quà vật lý",
        "points": 1553730432,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy lọc nước RO Philips ADD8976",
        "description": "Quà vật lý",
        "points": 8945789905,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí Sharp FP-J30E-A",
        "description": "Quà vật lý",
        "points": 2534269715,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí Sharp FP-JM30V-B",
        "description": "Quà vật lý",
        "points": 444321981,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí Sharp FP-JM40V-B",
        "description": "Quà vật lý",
        "points": 5698719715,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí Sharp FP-J80EV-H",
        "description": "Quà vật lý",
        "points": 8210980285,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bếp điện từ Korea King PIND-T34/B",
        "description": "Quà vật lý",
        "points": 213448038,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bếp điện hồng ngoại Korea King PINF-90/B",
        "description": "Quà vật lý",
        "points": 1856799715,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ lọc nước tại vòi Philips AWP3753/98",
        "description": "Quà vật lý",
        "points": 14264803,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay sinh tố cầm tay Tefal Infiny Force HB943838",
        "description": "Quà vật lý",
        "points": 2564839506,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy hút bụi cầm tay không dây Deerma VC20PLUS",
        "description": "Quà vật lý",
        "points": 227749973,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Máy hút bụi cầm tay không dây Deerma VC25",
        "description": "Quà vật lý",
        "points": 249532962,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Bộ máy tạo kiểu tóc Philips BHP398/00",
        "description": "Quà vật lý",
        "points": 1239159734,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn ủi hơi cầm tay Philips STH3020/10",
        "description": "Quà vật lý",
        "points": 1530240266,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình đun siêu tốc Philips HD9339/80",
        "description": "Quà vật lý",
        "points": 1320090228,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi nấu Levante đáy từ Korea King KP-24LI",
        "description": "Quà vật lý",
        "points": 1722379525,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi cơm điện Toshiba RC-10DH2PV(W)",
        "description": "Quà vật lý",
        "points": 1757930418,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi cơm điện Toshiba RC-18IX1PV",
        "description": "Quà vật lý",
        "points": 3358640114,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bình đun siêu tốc Toshiba KT-17SH2NV",
        "description": "Quà vật lý",
        "points": 625499696,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Quạt đứng Toshiba F-LSA20VN",
        "description": "Quà vật lý",
        "points": 164802977199999,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Loa Bluetooth Xiaomi Speaker 2 QBH4141EU",
        "description": "Quà vật lý",
        "points": 428499525,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy tiệt trùng khử mùi tủ lạnh EraClean CW-B01",
        "description": "Quà vật lý",
        "points": 5530000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chảo Chống Dính Mishio Black Cube MK252 Size 30",
        "description": "Quà vật lý",
        "points": 8860000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bàn Chải Đánh Răng Điện sóng âm Kachi Sonic MK309 - Màu đen",
        "description": "Quà vật lý",
        "points": 7960000,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Bàn Chải Đánh Răng Điện sóng âm Kachi Sonic MK309 - Màu trắng",
        "description": "Quà vật lý",
        "points": 7960000,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Máy Đo Huyết Áp Bắp Tay Kachi MK293",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy massage trị liệu cầm tay không dây Kachi MK340",
        "description": "Quà vật lý",
        "points": 6241000,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Chảo nướng đá tròn 36cm MK347",
        "description": "Quà vật lý",
        "points": 7141000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bồn ngâm chân massage xếp gọn Kachi MK344",
        "description": "Quà vật lý",
        "points": 11631400,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Chảo không dính Diamond Premium Korea King KFP-28DI",
        "description": "Quà vật lý",
        "points": 900050095,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo không dính Diamond Premium Korea King KW-26DI",
        "description": "Quà vật lý",
        "points": 82974981,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo không dính K-Marble kèm xửng hấp đa năng Korea King KW-32MSI",
        "description": "Quà vật lý",
        "points": 1851280475,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy xay thịt Korea King PMC-15B/R/G (Blue)",
        "description": "Quà vật lý",
        "points": 1272850114,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Ấm điện đun nước Korea King PWP-17P/G (Hồng)",
        "description": "Quà vật lý",
        "points": 122381962,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bình thủy điện Korea King PHT-30",
        "description": "Quà vật lý",
        "points": 2145019772,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bếp điện từ đơn Toshiba IC-20S2PV",
        "description": "Quà vật lý",
        "points": 172448019,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay sinh tố Toshiba BL-70PR1NV",
        "description": "Quà vật lý",
        "points": 1282609582,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Combo 02 Nước lau đồ gia dụng sinh học Cô cà chua Sạch tuốt 500ml",
        "description": "Quà vật lý",
        "points": 2410000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Combo 02 Nước rửa bồn cầu sinh học Cô cà chua Toilet 500ml",
        "description": "Quà vật lý",
        "points": 2410000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Combo 02 Nước rửa chén sinh học Cô cà chua 500ml",
        "description": "Quà vật lý",
        "points": 2010000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Combo 02 Nước rửa tay sinh học Cô cà chua 500ml",
        "description": "Quà vật lý",
        "points": 2010000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Combo 02 Nước lau sàn sinh học Cô cà chua 500ml",
        "description": "Quà vật lý",
        "points": 1890000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Combo 02 Nước giặt sinh học Cô cà chua  500ml",
        "description": "Quà vật lý",
        "points": 1890000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Nước lau đồ gia dụng sinh học Cô cà chua Sạch tuốt 500ml",
        "description": "Quà vật lý",
        "points": 1930000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Nước rửa bồn cầu  sinh học Cô cà chua Toilet Mới toanh  500ml",
        "description": "Quà vật lý",
        "points": 1930000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Combo 02 Nước rửa chén sinh học Cô cà chua 500ml (Mới)",
        "description": "Quà vật lý",
        "points": 2410000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Cô cà chua rửa tay mới toanh 500ml",
        "description": "Quà vật lý",
        "points": 1930000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo 02 Nước giặt sinh học Cô cà chua Mới toanh  500ml",
        "description": "Quà vật lý",
        "points": 2210000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Cô cà chua tắm gội 600ml",
        "description": "Quà vật lý",
        "points": 5305000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mách nhỏ Đuổi kiến gián",
        "description": "Quà vật lý",
        "points": 1930000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mách nhỏ Rửa tay thảo mộc",
        "description": "Quà vật lý",
        "points": 1930000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mách nhỏ Khử khuẩn khử mùi ô tô",
        "description": "Quà vật lý",
        "points": 2721000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi Chiên Không Dầu Lock&Lock Jumbo Plus Air Fryer màu đen",
        "description": "Quà vật lý",
        "points": 47237105,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy hút bụi Lock&Lock 0.4L, 400W Màu đen",
        "description": "Quà vật lý",
        "points": 29780042,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Bếp điện từ Lock&Lock Induction Cooker 2000W - Màu đen",
        "description": "Quà vật lý",
        "points": 20311612,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ hộp cơm giữ nhiệt LocknLock kèm bộ muỗng, nĩa và túi đựng - Màu xanh",
        "description": "Quà vật lý",
        "points": 15331283,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Bàn chải đánh răng điện Lock&Lock Sạc không dây - màu đen",
        "description": "Quà vật lý",
        "points": 15374736,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Bộ hộp cơm giữ nhiệt LocknLock Pump Vacuum Lunch box (kèm bộ đũa và thìa, túi)",
        "description": "Quà vật lý",
        "points": 13935010,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Bàn là hơi nước cầm tay Locknlock Handy Steamer, 1600W - Màu trắng",
        "description": "Quà vật lý",
        "points": 13719973,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Bộ hộp cơm giữ nhiệt LocknLock bằng thép không gỉ (kèm đũa, túi đựng) - Màu bạc",
        "description": "Quà vật lý",
        "points": 12020965,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Nồi 2 tay cầm Suit Locknlock CSU1222PIK - 22cm",
        "description": "Quà vật lý",
        "points": 11973193,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi thấp Suit LocknLock 24cm CSU1242PIK",
        "description": "Quà vật lý",
        "points": 11327216,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi 2 tay cầm Suit LocknLock 20cm CSU1202PIK",
        "description": "Quà vật lý",
        "points": 10635600,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo Suit Locknlock 26cm CSU1263PIK",
        "description": "Quà vật lý",
        "points": 7529200,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo Suit LocknLock 24cm CSU1243PIK",
        "description": "Quà vật lý",
        "points": 7089200,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo sâu lòng Suit LocknLock 22cm CSU1225PIK",
        "description": "Quà vật lý",
        "points": 6807600,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy nướng bánh mì LocknLock 700W - Màu trắng Mint",
        "description": "Quà vật lý",
        "points": 10128400,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Ấm đun bằng thép không gỉ LocknLock 1.7L 1800W - màu đen",
        "description": "Quà vật lý",
        "points": 7763600,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bình giữ nhiệt LocknLock bằng thép không gỉ RigaTumbler 897ml LHC4160",
        "description": "Quà vật lý",
        "points": 6942000,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Bình giữ nhiệt Lock&Lock Vacuum Bottle 800ml bằng thép không gỉ LHC6180",
        "description": "Quà vật lý",
        "points": 6334500,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Cây lau nhà dạng xịt nước LocknLock gồm cây lau, 2 bông lau, 36*10*129cm",
        "description": "Quà vật lý",
        "points": 5393200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dụng cụ băm rau củ quả Ring Pull Chopper LocknLock, 900ml – Màu xanh lá CKS314GRN",
        "description": "Quà vật lý",
        "points": 3207350,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Bộ Ấm, Chén Trà, Hũ Đựng Trà Minh Long - An Nhiên",
        "description": "Quà vật lý",
        "points": 252638914,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Combo Bộ Ấm, Chén Trà, Hũ Đựng Trà Sứ Minh Long - An Nhiên Minh Nguyệt",
        "description": "Quà vật lý",
        "points": 252638914,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.38 L - Gastroline Đồng Tâm Xanh Lá",
        "description": "Quà vật lý",
        "points": 241436828,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.8 L - Camellia - Kết Duyên",
        "description": "Quà vật lý",
        "points": 201073232,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.8 L - Camellia - Tứ Linh",
        "description": "Quà vật lý",
        "points": 201073232,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.8 L Camellia - Hoa Mai",
        "description": "Quà vật lý",
        "points": 19796834,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.8 L - Camellia - Hoa Đào",
        "description": "Quà vật lý",
        "points": 19796834,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.7 L - Sen Màu",
        "description": "Quà vật lý",
        "points": 188136182,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.8 L - Camellia - Hương Biển Kem",
        "description": "Quà vật lý",
        "points": 182961362,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Nồi Sứ Dưỡng Sinh Minh Long Healthy Cook Luna 3.0 L - Dùng Cho Bếp Từ - Xanh Rêu",
        "description": "Quà vật lý",
        "points": 174992139,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.45 L - Anh Vũ - Chỉ Bạch Kim",
        "description": "Quà vật lý",
        "points": 153464888,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Nồi Sứ Dưỡng Sinh Minh Long Healthy Cook Vesta 3.0L - Dùng Cho Bếp Từ - Xanh Rêu",
        "description": "Quà vật lý",
        "points": 14880755,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.47 L - Anna Elip - An Nhiên",
        "description": "Quà vật lý",
        "points": 139310356,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Trà Minh Long 0.47 L - Anna Elip - An Nhiên Minh Nguyệt",
        "description": "Quà vật lý",
        "points": 139310356,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Ấm, Chén Trà Anna 0.47L Viền Chỉ Vàng Và Ly Sứ Dưỡng Sinh Minh Long",
        "description": "Quà vật lý",
        "points": 12109499,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Nồi Sứ Dưỡng Sinh Minh Long Healthy Cook Luna 2L - Dùng Cho Bếp Từ - Xanh Rêu",
        "description": "Quà vật lý",
        "points": 12034604,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long Cao 0.47 L - Anna - Hương Sen",
        "description": "Quà vật lý",
        "points": 11964604,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.7 L - Mẫu Đơn IFP - Chỉ Vàng",
        "description": "Quà vật lý",
        "points": 118276112,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Nồi Sứ Dưỡng Sinh Minh Long Healthy Cook Luna 3.0 L - Dùng Cho Bếp Gas, Bếp Hồng Ngoại - Xanh Rêu",
        "description": "Quà vật lý",
        "points": 116930659,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.8 L - Camellia - Lộc Lạc",
        "description": "Quà vật lý",
        "points": 111548846,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Nồi Sứ Dưỡng Sinh Minh Long Healthy Cook Vesta 2.0 L - Dùng Cho Bếp Từ - Xanh Rêu",
        "description": "Quà vật lý",
        "points": 111238357,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.8 L - Camellia - Chỉ Vàng",
        "description": "Quà vật lý",
        "points": 10499600,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.7 L - Jasmine - Quả Đầu Mùa",
        "description": "Quà vật lý",
        "points": 10499600,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.7 L - Jasmine - Phước Lộc Thọ",
        "description": "Quà vật lý",
        "points": 9986600,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.47 L - Anna Elip - Viền Chỉ Vàng (Minh Nguyệt)",
        "description": "Quà vật lý",
        "points": 9865300,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Nồi Sứ Dưỡng Sinh Minh Long Healthy Cook Vesta 3.0 L - Dùng Cho Bếp Gas, Bếp Hồng Ngoại - Xanh Rêu",
        "description": "Quà vật lý",
        "points": 9565940,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.7 L - Jasmine - Chim Lạc",
        "description": "Quà vật lý",
        "points": 8755400,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Hộp Cơm, Đựng Thực Phẩm Giữ Nhiệt 15 cm + Ly Sứ Dưỡng Sinh Minh Long - Red Karakusa",
        "description": "Quà vật lý",
        "points": 7731220,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ Hộp Cơm, Đựng Thực Phẩm Giữ Nhiệt 15cm + Ly Sứ Dưỡng Sinh Minh Long 0.48L - Hoa Văn Mosaic",
        "description": "Quà vật lý",
        "points": 7801220,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ Ấm Chén Trà Sứ Minh Long 0.7 L - Jasmine - Chỉ Xanh Lá",
        "description": "Quà vật lý",
        "points": 7729400,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.45 L - Anh Vũ - Trắng Ngà",
        "description": "Quà vật lý",
        "points": 7556800,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Hộp Cơm, Đựng Thực Phẩm Giữ Nhiệt 15cm + Ly Sứ Dưỡng Sinh Minh Long - Đại Dương",
        "description": "Quà vật lý",
        "points": 7575500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ Hộp Cơm, Đựng Thực Phẩm Giữ Nhiệt 15 cm + Ly Sứ 0.48L Dưỡng Sinh Minh Long - Hoa Văn Indigo",
        "description": "Quà vật lý",
        "points": 7575500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ Hộp Cơm, Đựng Thực Phẩm Giữ Nhiệt 15 cm + Ly Sứ Dưỡng Sinh Minh Long - Họa Tiết Komos",
        "description": "Quà vật lý",
        "points": 7575500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.5 L - Camellia - Chỉ Vàng",
        "description": "Quà vật lý",
        "points": 7575500,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.7 L - Mẫu Đơn IFP - Trắng Ngà",
        "description": "Quà vật lý",
        "points": 7421600,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long Elip 0.47 L - Anna - Trắng Ngà",
        "description": "Quà vật lý",
        "points": 6069100,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ 0.65 L Daisy Trắng Minh Long",
        "description": "Quà vật lý",
        "points": 5985200,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ Ấm, Chén Trà Sứ Minh Long 0.5 L - Camellia - Trắng",
        "description": "Quà vật lý",
        "points": 5523500,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Máy massage chống lão hóa mắt Lifetrons EM-100",
        "description": "Quà vật lý",
        "points": 8444362,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Máy xịt dưỡng ẩm Nano Lifetrons NS-400",
        "description": "Quà vật lý",
        "points": 16806350,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy rửa mặt và nâng cơ Lifetrons CMD-100",
        "description": "Quà vật lý",
        "points": 441018899,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy tẩy tế bào chết và nâng cơ mặt Lifetrons UI-400",
        "description": "Quà vật lý",
        "points": 53972850,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy nâng cơ và tái tạo da chuyên sâu Lifetrons RF-700",
        "description": "Quà vật lý",
        "points": 49440350,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy phục hồi và trẻ hóa da Lifetrons EP-100",
        "description": "Quà vật lý",
        "points": 414318305,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy massage công nghệ ánh sáng và ion đẩy dưỡng chất chống lão hóa EM-400DS",
        "description": "Quà vật lý",
        "points": 147312899,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Máy nâng cơ và cải thiện sắc tố da EP-400",
        "description": "Quà vật lý",
        "points": 645723097,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy rửa mặt kết hợp massage công nghệ sóng siêu âm sonic Touch beauty – TB 1788",
        "description": "Quà vật lý",
        "points": 111712196,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Ring",
        "description": "Quà vật lý",
        "points": 11448000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Talk 2",
        "description": "Quà vật lý",
        "points": 9930000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Visionary | Màn AMOLED | 100 chế độ thể thao | Nghe gọi | TWS",
        "description": "Quà vật lý",
        "points": 17703000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy tiệt trùng UV bbluv Uvi 4in1 (White/Aqua)",
        "description": "Quà vật lý",
        "points": 4264271,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đèn ngủ di động đổi màu bằng silicone bbluv Hibu",
        "description": "Quà vật lý",
        "points": 4777271,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy dũa móng tay cho bé bbluv Trimo",
        "description": "Quà vật lý",
        "points": 4777271,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nhiệt ẩm kế bbluv Igro",
        "description": "Quà vật lý",
        "points": 258536449999999,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí (HEPA) bbluv Pure 3in1",
        "description": "Quà vật lý",
        "points": 15499000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lều du lịch bbluv Nido mini 2in1",
        "description": "Quà vật lý",
        "points": 124072752999999,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Lều du lịch bbluv Nido 2in1",
        "description": "Quà vật lý",
        "points": 142884329,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Lều du lịch tự bung chống tia UV (SPF 50+) đi kèm màn chống muỗi bbluv Sunkito (Aqua/Grey)",
        "description": "Quà vật lý",
        "points": 88113645,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Hồ bơi bãi biển cho bé bbluv Arena",
        "description": "Quà vật lý",
        "points": 5875000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xe scooter trẻ em Scoot and Ride Highwaykick 1 (Ash/Forest/Rose/Steel/Blueberry/Kiwi/Lemon/Peach)",
        "description": "Quà vật lý",
        "points": 21926000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mũ đội đầu cho bé Scoot and Ride size S (Forest)",
        "description": "Quà vật lý",
        "points": 9977271,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mũ đội đầu phản quang cho bé Scoot and Ride size XXS (Steel/Rose/Forest/Ash)",
        "description": "Quà vật lý",
        "points": 10996400,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo trẻ em Scoot and Ride 6L (Rose/Steel/Peach/Kiwi)",
        "description": "Quà vật lý",
        "points": 10926400,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Địu trẻ em Joie Savvy (Butterscotch/Marina)",
        "description": "Quà vật lý",
        "points": 27404000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ghế ăn trẻ em Joie Mimzy Snacker (Alphabet/What Time Is It/Leo/Beary Happy)",
        "description": "Quà vật lý",
        "points": 18344000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ghế ăn trẻ em Joie Multiply 6in 1 (Petite City/Flowers Forever/Leo/Portrait)",
        "description": "Quà vật lý",
        "points": 185377455,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nôi đưa trẻ em Joie Serina 2in1 Portrait",
        "description": "Quà vật lý",
        "points": 518914164,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ghế rung trẻ em Joie Dreamer (Petite City/Flowers Forever/Starry Night/Portrait/Leo)",
        "description": "Quà vật lý",
        "points": 22176000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xe đẩy trẻ em Joie Pact W/ RC&ADPT&TB (Gray Flannel/Laurel/Deep Sea)",
        "description": "Quà vật lý",
        "points": 44210000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xe đẩy trẻ em Joie Litetrax 4 DLX W/ RC (Gray Flannel/Deep Sea/Laurel)",
        "description": "Quà vật lý",
        "points": 57622000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Quạt đối lưu không khí Iris Ohyama TAF-MKM10",
        "description": "Quà vật lý",
        "points": 6350000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Quạt đối lưu không khí Iris Ohyama PCF-HE18 (White)",
        "description": "Quà vật lý",
        "points": 6350000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh IMISW01 Black Imilab W01",
        "description": "Quà vật lý",
        "points": 7700000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chuột + bàn phím 1 x Keyboard, 1 x Mouse, 1 x USB Receiver MWWC01 3175542 Xiaomi MIIIW",
        "description": "Quà vật lý",
        "points": 5025000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tăm nước Xiaomi Flosser MIJIA MEO701 MEO701 Xiaomi Mijia",
        "description": "Quà vật lý",
        "points": 9105000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nước hoa Pháp Akoya Delicate Rose: Eau De Parfume For Women 60ml",
        "description": "Quà vật lý",
        "points": 8655000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp GALICE Eau de Parfum for women 100ml",
        "description": "Quà vật lý",
        "points": 12977500,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp RED PEARL Eau De Parfume For Women 100ml",
        "description": "Quà vật lý",
        "points": 12977500,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp MONDAINE: Eau De Parfume For Women 100ml",
        "description": "Quà vật lý",
        "points": 14260000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp ELMIRA Eau de Parfum for Women 100 ml",
        "description": "Quà vật lý",
        "points": 15970000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp DIPLOMATE POUR FEMME Eau de parfume for women 100ml",
        "description": "Quà vật lý",
        "points": 15970000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp Diplomate Legend Eau de Toilette for Men - 100 ml",
        "description": "Quà vật lý",
        "points": 15970000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp UNVEIL Eau de Toilette for Men 90 ml",
        "description": "Quà vật lý",
        "points": 14260000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp Space Time Quantium Eau De Toilette For Men 90 ml",
        "description": "Quà vật lý",
        "points": 14687500,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "Nước hoa Pháp AVIATOR Authentic: Eau De Toilette For Men 100ml",
        "description": "Quà vật lý",
        "points": 14260000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp NUPTIA PASSION Eau de parfume for women 100ml",
        "description": "Quà vật lý",
        "points": 14687500,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp FLEURS DE SISTELL GOLD Eau de Parfume – 100ml",
        "description": "Quà vật lý",
        "points": 14260000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp ADAGE BLUSH ADAGE BLUSH Eau De Parfume For Women 100ml",
        "description": "Quà vật lý",
        "points": 15799000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa Pháp WRITER Eau De Toilette For Men 100ml",
        "description": "Quà vật lý",
        "points": 15970000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa RICH MAN GAME Eau De Toilette For Men - 100ml",
        "description": "Quà vật lý",
        "points": 13747000,
        "type": "Mass",
        "icon": "🎮"
    },
    {
        "name": "Nước hoa ONCE UPON A FRAGRANCE IT’S ABOUT TIME - EAU DE TOILETTE 100ml",
        "description": "Quà vật lý",
        "points": 11866000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa ONCE UPON A FRAGRANCE WITHOUT YOU - EAU DE TOILETTE 100ml",
        "description": "Quà vật lý",
        "points": 11866000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa ONCE UPON A FRAGRANCE TRAVELLER - EAU DE TOILETTE 100ml",
        "description": "Quà vật lý",
        "points": 11866000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa ONCE UPON A FRAGRANCE SOMEONE - EAU DE TOILETTE 100ml",
        "description": "Quà vật lý",
        "points": 11866000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa ONCE UPON A FRAGRANCE KISS & SPELL - EAU DE TOILETTE 100ml",
        "description": "Quà vật lý",
        "points": 11866000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa ONCE UPON A FRAGRANCE LOVE AT FIRST SCENT – Eau De Toilette100ml",
        "description": "Quà vật lý",
        "points": 11866000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa ROSE LAND LOVE Eau de Parfume For Women – 60ml",
        "description": "Quà vật lý",
        "points": 8060000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước hoa SECRET DE SISTELLE Eau de Parfume For Women 85ml",
        "description": "Quà vật lý",
        "points": 14687500,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Máy chiếu Wanbo T2R",
        "description": "Quà vật lý",
        "points": 48573000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí Xiaomi Smart Air Purifier 4 Compact",
        "description": "Quà vật lý",
        "points": 24214000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí Xiaomi Air Purifier 4 Lite",
        "description": "Quà vật lý",
        "points": 36907500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí Xiaomi Air Purifier 4",
        "description": "Quà vật lý",
        "points": 48337000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí Xiaomi Air Purifier 4 Pro",
        "description": "Quà vật lý",
        "points": 60786000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Xiaomi Redmi Buds 4",
        "description": "Quà vật lý",
        "points": 14983500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Xiaomi Redmi Buds 3 Lite",
        "description": "Quà vật lý",
        "points": 5595000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Camera Imilab C21",
        "description": "Quà vật lý",
        "points": 9120500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Camera Imilab A1",
        "description": "Quà vật lý",
        "points": 9120500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Camera Imilab EC3",
        "description": "Quà vật lý",
        "points": 14882100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Súng Massage Gun Pro New Yunmai YMFG-B563",
        "description": "Quà vật lý",
        "points": 32088000,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Súng Massage Gun Prime Yunmai YMFG-B453",
        "description": "Quà vật lý",
        "points": 27603500,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Súng Massage Gun SE Yunmai MV-FG-0308",
        "description": "Quà vật lý",
        "points": 24507500,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Súng Massage Gun Extra Mini Yunmai MVFG-M281",
        "description": "Quà vật lý",
        "points": 16181500,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Máy Bơm Lốp Xe 70mai Air Compressor Lite Midrive TP03",
        "description": "Quà vật lý",
        "points": 7962000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Robot hút bụi Ecovacs Deebot T10",
        "description": "Quà vật lý",
        "points": 145613000,
        "type": "Mass",
        "icon": "🤖"
    },
    {
        "name": "Robot hút bụi Ecovacs Deebot T10 Plus",
        "description": "Quà vật lý",
        "points": 191700000,
        "type": "Mass",
        "icon": "🤖"
    },
    {
        "name": "Súng Massage Gun-PRO BASIC Yunmai YMJM-551S",
        "description": "Quà vật lý",
        "points": 34143500,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Bảng viết điện tử Xiaomi Mijia 13.5 inch XMXHB02WC Xiaomi",
        "description": "Quà vật lý",
        "points": 4592500,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Máy tăm nước Xiaomi Enpuly M6 Plus ENPULY",
        "description": "Quà vật lý",
        "points": 5611000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Bàn chải điện Xiaomi Mijia T300 MES602 và Đầu thay thế",
        "description": "Quà vật lý",
        "points": 7347500,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Tông đơ cắt tóc LFQ02KL Xiaomi Mijia",
        "description": "Quà vật lý",
        "points": 6635000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy hút bụi diệt khuẩn UV giường nệm CM800 Xiaomi Deerma",
        "description": "Quà vật lý",
        "points": 8760000,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Máy hút bụi diệt khuẩn UV giường nệm Xiaomi Deerma CM1900",
        "description": "Quà vật lý",
        "points": 16736000,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Bộ lắp ghép thông minh Learning Resources Starter 60 miếng LER 9148",
        "description": "Quà vật lý",
        "points": 6200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ lắp ghép thông minh Learning Resources Super 150 miếng LER 9164",
        "description": "Quà vật lý",
        "points": 10150000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ xếp hình UKBOO 110 chi tiết",
        "description": "Quà vật lý",
        "points": 3300000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ xếp hình UKBOO 111 chi tiết",
        "description": "Quà vật lý",
        "points": 5450000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ xếp hình UKBOO 243 chi tiết",
        "description": "Quà vật lý",
        "points": 9900000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ xếp hình UKBOO 40 chi tiết",
        "description": "Quà vật lý",
        "points": 2480000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ xếp hình UKBOO 52 chi tiết",
        "description": "Quà vật lý",
        "points": 2580000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ xếp hình UKBOO 62 chi tiết màu xanh trắng",
        "description": "Quà vật lý",
        "points": 2580000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ xếp hình UKBOO 62 chi tiết nhiều màu",
        "description": "Quà vật lý",
        "points": 2580000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ xếp hình UKBOO 93 chi tiết",
        "description": "Quà vật lý",
        "points": 5200000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cypress Bàn chơi âm nhạc Bibi-inn",
        "description": "Quà vật lý",
        "points": 7480000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cypress Đồ chơi âm nhạc 2 trong 1 Five star",
        "description": "Quà vật lý",
        "points": 6470000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Cypress Đồ chơi âm nhạc đa chức năng Bibi-inn",
        "description": "Quà vật lý",
        "points": 7430000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Cypress Đồ chơi thuyền âm nhạc",
        "description": "Quà vật lý",
        "points": 5230000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Cypress Hộp đồ chơi ma thuật đa năng Bibi-inn",
        "description": "Quà vật lý",
        "points": 6230000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Cypress Khối tam giác âm nhạc đa năng Jie star",
        "description": "Quà vật lý",
        "points": 7470000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cypress Ngôi nhà âm nhạc Jie star",
        "description": "Quà vật lý",
        "points": 5680000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cypress Ô tô điện thoại âm nhạc Jie star",
        "description": "Quà vật lý",
        "points": 4880000,
        "type": "Mass",
        "icon": "📱"
    },
    {
        "name": "Cypress Ô tô đồ chơi giáo dục",
        "description": "Quà vật lý",
        "points": 5530000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Cypress Xe buýt âm nhạc cho bé",
        "description": "Quà vật lý",
        "points": 7030000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồ chơi nhà bếp 62 chi tiết L666-49",
        "description": "Quà vật lý",
        "points": 5280000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi siêu thị 56 chi tiết",
        "description": "Quà vật lý",
        "points": 5730000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi siêu thị 62 chi tiết L666-49A",
        "description": "Quà vật lý",
        "points": 5780000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi siêu thị 66 chi tiết",
        "description": "Quà vật lý",
        "points": 5780000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Bàn đồ chơi xếp hình 35 chi tiết",
        "description": "Quà vật lý",
        "points": 5780000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Gặm nướu Edisonmama hình bánh mì sandwich KJ4264",
        "description": "Quà vật lý",
        "points": 2930000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Gặm nướu Edisonmama hình cây xương rồng KJ4263",
        "description": "Quà vật lý",
        "points": 2930000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Gặm nướu Edisonmama hình dây tây KJ4252",
        "description": "Quà vật lý",
        "points": 2680000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Gặm nướu Edisonmama hình dưa hấu KJ4260",
        "description": "Quà vật lý",
        "points": 3730000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Gặm nướu Edisonmama hình quả táo KJ4251",
        "description": "Quà vật lý",
        "points": 2680000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồ chơi treo nôi cũi Tumama TM127",
        "description": "Quà vật lý",
        "points": 8570000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi treo nôi cũi Tumama màu đen trắng",
        "description": "Quà vật lý",
        "points": 6870000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Thảm chơi Tumama cho bé hình vuông",
        "description": "Quà vật lý",
        "points": 16780712,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trống nhạc Tumama",
        "description": "Quà vật lý",
        "points": 4870000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồ chơi âm nhạc Tumama hình nấm đa chức năng",
        "description": "Quà vật lý",
        "points": 7170000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi cắm trại Tumama cho bé",
        "description": "Quà vật lý",
        "points": 9170000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi đàn Organ Tumama hình bò sữa 2in1",
        "description": "Quà vật lý",
        "points": 5870000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi gặm nướu Tumama hình thú",
        "description": "Quà vật lý",
        "points": 6570000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi hướng nghiệp kỹ sư Tumama cho bé",
        "description": "Quà vật lý",
        "points": 7870000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Bộ đồ chơi đường đua oto kèm thảm Tumama",
        "description": "Quà vật lý",
        "points": 6070000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Bộ lắp ghép Blocks giáng sinh 46 miếng",
        "description": "Quà vật lý",
        "points": 4280000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ lắp ghép Funny Blocks tàu hỏa 50 miếng",
        "description": "Quà vật lý",
        "points": 4080000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Gấu bông ú òa 33cm",
        "description": "Quà vật lý",
        "points": 3880000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "SOC bông dễ thương size 35x35",
        "description": "Quà vật lý",
        "points": 2580000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xe tải Daesung DS-406",
        "description": "Quà vật lý",
        "points": 6950000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe true wireless MOD - (Đen, Xám-Xanh)",
        "description": "Quà vật lý",
        "points": 19704250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe JIB 2 True Wireless - Đen",
        "description": "Quà vật lý",
        "points": 10703750,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe true wireless Push Active - (Đen/Cam, Xanh Đậm/Xanh lá, Xám/Xanh)",
        "description": "Quà vật lý",
        "points": 21619250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Riff wireless 2 - Đen",
        "description": "Quà vật lý",
        "points": 15491250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Gaming có dây SLYR - đen",
        "description": "Quà vật lý",
        "points": 17789250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe gaming có dây SLYR Pro",
        "description": "Quà vật lý",
        "points": 29279250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe gaming wireless PLYR - đen",
        "description": "Quà vật lý",
        "points": 35024250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe HESH EVO over ear - (Đen, Xám, Xanh 92)",
        "description": "Quà vật lý",
        "points": 26023750,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai Nghe Hesh ANC wireless over-ear - (Đen, Xám, Trắng)",
        "description": "Quà vật lý",
        "points": 31768750,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Cassette wireless -(Đen, Tím, Xanh Cô Ban, Xám)",
        "description": "Quà vật lý",
        "points": 9960000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Crusher Evo Wireless Over-Ear- (Đen, Xanh Dương, Xám, Xám Chill)",
        "description": "Quà vật lý",
        "points": 48429250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo siêu nhẹ Beast18",
        "description": "Quà vật lý",
        "points": 365327273,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo siêu nhẹ Beast28",
        "description": "Quà vật lý",
        "points": 413170909,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước gấp gọn",
        "description": "Quà vật lý",
        "points": 8725000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hộp du lịch chống nước – 100ml",
        "description": "Quà vật lý",
        "points": 3975000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Túi đựng kháng nước Droplet (Xanh, Đen)",
        "description": "Quà vật lý",
        "points": 4925000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Balo kháng nước Freefly16",
        "description": "Quà vật lý",
        "points": 221796364,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Túi kháng nước Duffle Freefly",
        "description": "Quà vật lý",
        "points": 231365091,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Bộ 3 lọ đựng dung dịch FlatPak",
        "description": "Quà vật lý",
        "points": 106971636,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Túi FlatPak chống nước",
        "description": "Quà vật lý",
        "points": 8725000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Túi bánh xà phòng Flatpak (Than, Xanh Dương)",
        "description": "Quà vật lý",
        "points": 3975000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Túi FlatPak Zipper",
        "description": "Quà vật lý",
        "points": 8725000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Balo chống nước Freerain 22",
        "description": "Quà vật lý",
        "points": 279208727,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Túi bao tử chống nước Freerain",
        "description": "Quà vật lý",
        "points": 16438400,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Chăn bỏ túi (Đen, Xanh Lá)",
        "description": "Quà vật lý",
        "points": 106971636,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Túi Laptop Base Layer",
        "description": "Quà vật lý",
        "points": 16438400,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Khăn tắm NanoDry lớn (Xanh, Đen, Xám)",
        "description": "Quà vật lý",
        "points": 9675000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Khăn NanoDry Trek (Xanh, Đen, Xám)",
        "description": "Quà vật lý",
        "points": 5875000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "On-Grid Packable Backpack",
        "description": "Quà vật lý",
        "points": 183521455,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "On-Grid Packable Hip Pack - Charcoal",
        "description": "Quà vật lý",
        "points": 116540364,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chăn bỏ túi mini – Màu đen",
        "description": "Quà vật lý",
        "points": 7775000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Khăn du lịch siêu nhẹ - Cỡ Lớn",
        "description": "Quà vật lý",
        "points": 106971636,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Khăn du lịch siêu nhẹ - Cỡ nhỏ",
        "description": "Quà vật lý",
        "points": 5875000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Hộp đựng thuốc",
        "description": "Quà vật lý",
        "points": 5875000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "áy vắt cam có cần gạt LocknLock EJJ256BLK",
        "description": "Quà vật lý",
        "points": 12489962,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 3 hộp thức ăn dặm 280ml cho bé LLG542S3IVY",
        "description": "Quà vật lý",
        "points": 4540000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi cơm điện LocknLock 0.8L EJR716IVY",
        "description": "Quà vật lý",
        "points": 15719847,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Hộp cơm điện LocknLock dung tích 2L EJR226IVY",
        "description": "Quà vật lý",
        "points": 17834758,
        "type": "Mass",
        "icon": "🍱"
    },
    {
        "name": "Chảo nhôm sâu lòng chống dính BAUM Marble 28cm LocknLock LBU1285",
        "description": "Quà vật lý",
        "points": 7478800,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo nhôm chống dính BAUM Marble 28cm LBU1283",
        "description": "Quà vật lý",
        "points": 5639600,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy xay sinh tố Lock&Lock dung tích tối đa 3L - Đa tốc độ - 3 chế độ cài sẵn (Nhồi/ Nghiền đá/ Xay sinh tố) - EJM476SLV",
        "description": "Quà vật lý",
        "points": 45106510,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Bộ DỤNG CỤ NHÀ BẾP 6P Good care LocknLock CKT330S01",
        "description": "Quà vật lý",
        "points": 12330680,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "NỒI ÁP SUẤT ĐIỆN TỬ-6L LocknLock EJP666SLV",
        "description": "Quà vật lý",
        "points": 34939009,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Bộ dao nhà bếp 2 món CKK304",
        "description": "Quà vật lý",
        "points": 5851200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi Lock&Lock Handycook có nắp đậy 14cm - LHD1142",
        "description": "Quà vật lý",
        "points": 3871200,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo vuông Lock&Lock Handycook 14cm - LHD1146",
        "description": "Quà vật lý",
        "points": 2903200,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo chiên Lock&Lock Handycook có tay cầm 16 Cm - LHD1163",
        "description": "Quà vật lý",
        "points": 2516000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo Wok Lock&Lock Handycook có tay cầm 15.5cm - LHD1165",
        "description": "Quà vật lý",
        "points": 2709600,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy làm sữa đậu nành Lock&Lock, 220V~, 50Hz, 850W, 1.3L - Màu trắng EJS226",
        "description": "Quà vật lý",
        "points": 30241056,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy làm sữa chua LocknLock, 220V, 50 HZ, 20W, 175*175*198mm EJY110SLV",
        "description": "Quà vật lý",
        "points": 6440400,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình giữ nhiệt LocknLock Easy Outdoor Vacuum Bottle 1.2L - Màu ngà LHC1484IVY",
        "description": "Quà vật lý",
        "points": 9414800,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Bình giữ nhiệt LocknLock Easy Outdoor Vacuum Bottle 1.2L - Màu xanh navy LHC1484NVY",
        "description": "Quà vật lý",
        "points": 9414800,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Ấm đun nước dùng điện bằng thủy tinh, hiệu Lock&Lock 1.8L, 220-240V, 50/60Hz, 1850-2200W EJK341",
        "description": "Quà vật lý",
        "points": 10782105,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "MÁY XAY SINH TỐ CÁ NHÂN Lock & Lock Personal Blender 220/240V, 50/60Hz, 250W, 600ml - Màu trắng EJM436WHT",
        "description": "Quà vật lý",
        "points": 8746000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Chảo nhôm chống dính LocknLock BAUM Marble 24cm, 1 tay cầm LBU1243",
        "description": "Quà vật lý",
        "points": 4548800,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "EJM501DGRY - Máy đánh trứng Lock&Lock Hand Mixer 220-240V, 50/60Hz, 250-300W - Màu xám đậm",
        "description": "Quà vật lý",
        "points": 9142400,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "MÁY SẤY TÓC LocknLock, 220-240V, 50/60HZ, 2000-2300W - BLACK ENA146BLK",
        "description": "Quà vật lý",
        "points": 9380000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi điện đa năng LocknLock, 0.8L, 220V, 50Hz, 600W - màu đen EJP116BLK",
        "description": "Quà vật lý",
        "points": 8464400,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bình đun siêu tốc Lock&Lock Temperature Control Electric Kettle 1.7L EJK136SLV",
        "description": "Quà vật lý",
        "points": 13905802,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Xay Sinh Tố Lock&Lock EJM462 (350W - 1.2 Lít)",
        "description": "Quà vật lý",
        "points": 15896827,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Bếp Hồng Ngoại Lock&Lock EJI421 (2000W)",
        "description": "Quà vật lý",
        "points": 21055794,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hộp cơm điện Lock&Lock EJR216 (2L)",
        "description": "Quà vật lý",
        "points": 13861557,
        "type": "Mass",
        "icon": "🍱"
    },
    {
        "name": "Vỉ nướng điện Lock&Lock EJG221 (1300W)",
        "description": "Quà vật lý",
        "points": 14280121,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi điện đa năng Locknlock Electric multi pot 220V, 50Hz, 600W, 1.5L- Màu ngà EJP436IVY",
        "description": "Quà vật lý",
        "points": 10418000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Súng massage Kachi MK353 Pro 6 đầu massage kèm đai rung",
        "description": "Quà vật lý",
        "points": 16042900,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Tăm nước Kachi MK357 nhỏ gọn dễ dàng bỏ trong túi xách",
        "description": "Quà vật lý",
        "points": 9641000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Bình đun nước siêu tốc Benny BJ-18",
        "description": "Quà vật lý",
        "points": 512000076,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy tỉa lông mũi Panasonic ER-GN30-K453",
        "description": "Quà vật lý",
        "points": 473050038,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chảo không dính Diamond Premium Korea King KFP-26DI",
        "description": "Quà vật lý",
        "points": 83974981,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo không dính Diamond Premium Korea King KW-28DI",
        "description": "Quà vật lý",
        "points": 918600285,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi nấu Levante đáy từ Korea King KP-28LI",
        "description": "Quà vật lý",
        "points": 2040299345,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi áp suất Korea King PEPC - 60STSN",
        "description": "Quà vật lý",
        "points": 246930019,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Ấm điện đun nước Korea King PWP-17P/G (Xanh)",
        "description": "Quà vật lý",
        "points": 123378962,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bếp điện từ Korea King PIND-T39/B",
        "description": "Quà vật lý",
        "points": 2469609715,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ ga và Chăn chần bông Ai By Akemi Colourdream Belial MicroXT Sateen, gồm 5 món (King/Queen) (1m6x2m)",
        "description": "Quà vật lý",
        "points": 166292425999999,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ ga và Chăn chần bông Ai By Akemi Colourdream Belial MicroXT Sateen, gồm 5 món (King/Queen) (1m8x2m)",
        "description": "Quà vật lý",
        "points": 175688444,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ ga và Vỏ gối Ai By Akemi Precious, gồm 4 món (King/Queen) (1.6mx2m)",
        "description": "Quà vật lý",
        "points": 5793942,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ ga và Vỏ gối Ai By Akemi Precious, gồm 4 món (King/ Queen) (1.8mx2m)",
        "description": "Quà vật lý",
        "points": 59804935,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ ga và Chăn chần bông Ai By Akemi Colourkissed Sachoyo, gồm 5 món (King / Queen) (1.6mx2m)",
        "description": "Quà vật lý",
        "points": 138104374,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ ga và Chăn chần bông Ai By Akemi Colourkissed Sachoyo, gồm 5 món (King / Queen) (1.8mx2m)",
        "description": "Quà vật lý",
        "points": 156896408999999,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ ga và Vỏ gối Ai By Akemi Colourdream Belial, gồm 4 món (King / Queen) (1.6mx2m)",
        "description": "Quà vật lý",
        "points": 59804935,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ ga và Vỏ gối Ai By Akemi Colourdream Belial, gồm 4 món (King / Queen) (1.8mx2m)",
        "description": "Quà vật lý",
        "points": 616703549999999,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bình nước Lohas Flask 750ml (màu mới)",
        "description": "Quà vật lý",
        "points": 4617500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Eco bottle 1.5L",
        "description": "Quà vật lý",
        "points": 3937500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "HỘP CƠM LOLLY TUP",
        "description": "Quà vật lý",
        "points": 2127000,
        "type": "Mass",
        "icon": "🍱"
    },
    {
        "name": "Chảo T Chef Series Frypan 24cm (nắp kính)",
        "description": "Quà vật lý",
        "points": 57213000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi T Chef Series Casserole 3.8L (nắp kính)",
        "description": "Quà vật lý",
        "points": 49557000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bình nước Mini Lohas 350ml",
        "description": "Quà vật lý",
        "points": 3810000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Eco Bottle Gen II 1L",
        "description": "Quà vật lý",
        "points": 3725000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ hộp cơm Small Round Click To Go Màu mới",
        "description": "Quà vật lý",
        "points": 8370000,
        "type": "Mass",
        "icon": "🍱"
    },
    {
        "name": "Bộ hộp trữ mát có nút hô hấp Ventsmart 4 hộp",
        "description": "Quà vật lý",
        "points": 25031350,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lotion Dưỡng Ẩm Và Cân Bằng Da Từ Hoa Hồng 100% Tự Nhiên Caudalie Vinoclean 200ml",
        "description": "Quà vật lý",
        "points": 6565000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Kem Tẩy Tế Bào Chết Giúp Thanh Lọc Da Caudalie Vinoclean 75ml",
        "description": "Quà vật lý",
        "points": 7325000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Paco Rabanne Lady Million Edp 30Ml",
        "description": "Quà vật lý",
        "points": 17244400,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Paco Rabanne Olympea Blossom EDP 30ml",
        "description": "Quà vật lý",
        "points": 16669600,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Paco Rabanne Olympea Blossom EDP 50ml",
        "description": "Quà vật lý",
        "points": 23375600,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Paco Rabanne Olympéa Solar EDP 30ml",
        "description": "Quà vật lý",
        "points": 18298200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Paco Rabanne Olympéa Solar EDP 50ml",
        "description": "Quà vật lý",
        "points": 25483200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Paco Rabanne Phantom EDT 50ml",
        "description": "Quà vật lý",
        "points": 21172200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Absolutes Scented Candle 180g Rose Geranium",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Absolutes Scented Candle 180g Precious Jasmine",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Absolutes Scented Candle 180g Orange Blossom",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Absolutes Scented Candle 180g Lavender",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Absolutes Scented Candle 180g Provence",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Absolutes Scented Candle 180g Verbena",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Absolutes Scented Candle 180g Sea Samphire",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Absolutes Scented Candle 180g Rose",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Absolutes Travel Set Precious Jasmine",
        "description": "Quà vật lý",
        "points": 5615000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Absolutes Travel Set Orange Blossom",
        "description": "Quà vật lý",
        "points": 5615000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Absolutes Travel Set Rose Geranium",
        "description": "Quà vật lý",
        "points": 5615000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Bộ 3 Dưỡng Da Tay Absolutes",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Sữa Tắm Absolutes 250ml Precious Jasmine",
        "description": "Quà vật lý",
        "points": 3430000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Sữa Tắm Absolutes 250ml Orange Blossom",
        "description": "Quà vật lý",
        "points": 3430000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Sữa Tắm Absolutes 250ml Rose Geranium",
        "description": "Quà vật lý",
        "points": 3430000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Kem Dưỡng Thể Absolutes 250ml Precious Jasmine",
        "description": "Quà vật lý",
        "points": 4665000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Panier Des Sens Kem Dưỡng Thể Absolutes 250ml Orange Blossom",
        "description": "Quà vật lý",
        "points": 4665000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Panier Des Sens Kem Dưỡng Thể Absolutes 250ml Rose Geranium",
        "description": "Quà vật lý",
        "points": 4665000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Panier Des Sens Sữa Tắm Essentials 250ml Lavender",
        "description": "Quà vật lý",
        "points": 3430000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Sữa Tắm Essentials 250ml Provence",
        "description": "Quà vật lý",
        "points": 3430000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Sữa Tắm Essentials 250ml Verbena",
        "description": "Quà vật lý",
        "points": 3430000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Sữa Tắm Essentials 250ml Sea Samphire",
        "description": "Quà vật lý",
        "points": 3430000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Sữa Tắm Essentials 250ml Rose",
        "description": "Quà vật lý",
        "points": 3430000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Kem Dưỡng Thể Essentials 250ml Lavender",
        "description": "Quà vật lý",
        "points": 4665000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Panier Des Sens Kem Dưỡng Thể Essentials 250ml Provence",
        "description": "Quà vật lý",
        "points": 4665000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Panier Des Sens Kem Dưỡng Thể Essentials 250ml Verbena",
        "description": "Quà vật lý",
        "points": 4665000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Panier Des Sens Kem Dưỡng Thể Essentials 250ml Sea Samphire",
        "description": "Quà vật lý",
        "points": 4665000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Panier Des Sens Kem Dưỡng Thể Essentials 250ml",
        "description": "Quà vật lý",
        "points": 4665000,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Marseille Absolutes 500ml Precious Jasmine",
        "description": "Quà vật lý",
        "points": 4570000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Marseille Absolutes 500ml Orange Blossom",
        "description": "Quà vật lý",
        "points": 4570000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Marseille Absolutes 500ml Rose Geranium",
        "description": "Quà vật lý",
        "points": 4570000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Marseille Absolutes 500ml Refill Precious Jasmine",
        "description": "Quà vật lý",
        "points": 3525000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Marseille Absolutes 500ml Refill Orange Blossom",
        "description": "Quà vật lý",
        "points": 3525000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Essentials Marseille 500ml Lavender",
        "description": "Quà vật lý",
        "points": 4570000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Essentials Marseille 500ml Provence",
        "description": "Quà vật lý",
        "points": 4570000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Essentials Marseille 500ml Verbena",
        "description": "Quà vật lý",
        "points": 4570000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Essentials Marseille 500ml Sea Samphire",
        "description": "Quà vật lý",
        "points": 4570000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Xà Phòng Dạng Lỏng Essentials Marseille 500ml Rose",
        "description": "Quà vật lý",
        "points": 4570000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Essentials 180g Lavender",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Essentials 180g Provence",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Essentials 180g Verbena",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Essentials 180g Sea Samphire",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Panier Des Sens Nến Thơm Essentials 180g Rose",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Muôn điều kì diệu 1 (2 cuốn) *",
        "description": "Quà vật lý",
        "points": 1444000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Muôn điều kì diệu 2 (2 cuốn) *",
        "description": "Quà vật lý",
        "points": 1444000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Muôn điều kì diệu 3 (2 cuốn) *",
        "description": "Quà vật lý",
        "points": 1444000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Việt Nam quê mình (3 cuốn) *",
        "description": "Quà vật lý",
        "points": 1633000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "123 Thổi nến mừng sinh nhật *",
        "description": "Quà vật lý",
        "points": 2101000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mau đi ngủ thôi",
        "description": "Quà vật lý",
        "points": 2281000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tớ đã lớn rồi (3 cuốn)",
        "description": "Quà vật lý",
        "points": 1633000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trường Sa - Biển ấy là của mình (2 cuốn)",
        "description": "Quà vật lý",
        "points": 1912000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xuân - hạ - thu - đông (4 cuốn)",
        "description": "Quà vật lý",
        "points": 2308000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bé học cách nói (4 cuốn) *",
        "description": "Quà vật lý",
        "points": 2308000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Đồng cỏ hoà ca",
        "description": "Quà vật lý",
        "points": 2461000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Em yêu Việt Nam mình (3 cuốn)",
        "description": "Quà vật lý",
        "points": 2605000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bật mí tí ti - thế giới diệu kì",
        "description": "Quà vật lý",
        "points": 1624000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cuộc phiêu lưu của bầy vịt",
        "description": "Quà vật lý",
        "points": 1831000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bay giữa mùa hoa",
        "description": "Quà vật lý",
        "points": 2101000,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Mùa hè của Nội",
        "description": "Quà vật lý",
        "points": 2101000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cùng con nói hay, nghĩ đẹp (2 cuốn)",
        "description": "Quà vật lý",
        "points": 3280000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Truyện cổ tích tử tế",
        "description": "Quà vật lý",
        "points": 3420500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bật lửa gỗ dạng khò",
        "description": "Quà vật lý",
        "points": 6790000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bật lửa gỗ dạng thường",
        "description": "Quà vật lý",
        "points": 6445000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bút bi gỗ",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Card visit gỗ",
        "description": "Quà vật lý",
        "points": 3240000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Loa đèn ver.1",
        "description": "Quà vật lý",
        "points": 5140000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sổ gỗ Walnut/Cherry/Maple",
        "description": "Quà vật lý",
        "points": 2960000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Vòng tay gỗ Trắc đen/Bách xanh",
        "description": "Quà vật lý",
        "points": 1150000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cốc gỗ đế vát/tròn",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dock card gỗ Walnut",
        "description": "Quà vật lý",
        "points": 2480000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Kính Vuông DB",
        "description": "Quà vật lý",
        "points": 8655000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Kính Vuông DN1",
        "description": "Quà vật lý",
        "points": 8655000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ hộp thực phẩm vuông Hokkaido 750-1500-2500ml",
        "description": "Quà vật lý",
        "points": 2186500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ hộp thực phẩm chữ nhật Hokkaido 750-1500-2500ml",
        "description": "Quà vật lý",
        "points": 2186500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "ộ 6 hộp thực phẩm chữ nhật Hokkaido 500-750-1000-1500-2000-2500ml",
        "description": "Quà vật lý",
        "points": 3461500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ 4 hộp thực phẩm tròn Hokkaido 500-1000-1500-2500ml",
        "description": "Quà vật lý",
        "points": 2441500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ 2 hộp thực phẩm tritan chữ nhật Hokaido 1000-2000ml",
        "description": "Quà vật lý",
        "points": 3274500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ 3 hộp thực phẩm tritan chữ nhật Hokaido 500-1000-2000m",
        "description": "Quà vật lý",
        "points": 4073500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Bộ 2 hộp gia vị Tritan Yoko",
        "description": "Quà vật lý",
        "points": 1676500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 3 hộp gia vị Tritan Yoko",
        "description": "Quà vật lý",
        "points": 2101500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước thể thao Kita Active 500ml",
        "description": "Quà vật lý",
        "points": 2016500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước thể thao Kita Active 700ml",
        "description": "Quà vật lý",
        "points": 2271500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Fami 500ml",
        "description": "Quà vật lý",
        "points": 2016500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Fami 700ml",
        "description": "Quà vật lý",
        "points": 2271500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Slim 500ml",
        "description": "Quà vật lý",
        "points": 2016500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Slim 700ml",
        "description": "Quà vật lý",
        "points": 2271500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước cao cấp Biwa 1.2L",
        "description": "Quà vật lý",
        "points": 1710500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước cao cấp Biwa 1.6L",
        "description": "Quà vật lý",
        "points": 2076000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước cao cấp Biwa Plus 1.6L",
        "description": "Quà vật lý",
        "points": 2076000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "ình nước cao cấp Biwa Plus 2.1L",
        "description": "Quà vật lý",
        "points": 2271500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hộp thuỷ tinh Nikko vuông kèm túi giữ nhiệt Yoshino",
        "description": "Quà vật lý",
        "points": 3487000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Hộp thuỷ tinh Nikko tròn kèm túi giữ nhiệt Yoshino",
        "description": "Quà vật lý",
        "points": 3316000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Hộp thuỷ tinh Nikko chữ nhật kèm túi giữ nhiệt Yoshino",
        "description": "Quà vật lý",
        "points": 3973000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Bộ 6 ly rượu vang Otaru Red 255 ml",
        "description": "Quà vật lý",
        "points": 3171100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 6 ly rượu vang Otaru White 210 ml",
        "description": "Quà vật lý",
        "points": 3171100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 6 ly thuỷ tinh Otaru Aqua 345 ml",
        "description": "Quà vật lý",
        "points": 3171100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 6 ly sâm panh Otaru Flute 190 ml",
        "description": "Quà vật lý",
        "points": 2901100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 6 cốc thuỷ tinh Hakone Glow 265 ml",
        "description": "Quà vật lý",
        "points": 2820100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 6 cốc thuỷ tinh Hakone Glow 360 ml",
        "description": "Quà vật lý",
        "points": 2820100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 6 cốc thuỷ tinh Hakone Glow 445 ml",
        "description": "Quà vật lý",
        "points": 2820100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước thuỷ tinh Nikko 1.3L",
        "description": "Quà vật lý",
        "points": 1984000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cốc giữ nhiệt Fuji Meet 350ml",
        "description": "Quà vật lý",
        "points": 4171000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình giữ nhiệt Fuji Street 470ml",
        "description": "Quà vật lý",
        "points": 4711000,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Bình giữ nhiệt Fuji Travel 500ml",
        "description": "Quà vật lý",
        "points": 4891000,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Bình pha trà giữ nhiệt Fuji Leaf 450ml",
        "description": "Quà vật lý",
        "points": 4711000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình pha trà giữ nhiệt Fuji Herb 460ml",
        "description": "Quà vật lý",
        "points": 4891000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ấm giữ nhiệt Fuji Home 1500ml",
        "description": "Quà vật lý",
        "points": 5971000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bình pha Cà phê kiểu Pháp Fuji Press 950ml",
        "description": "Quà vật lý",
        "points": 5971000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ thau rổ vuông Yoko 23cm",
        "description": "Quà vật lý",
        "points": 1591500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ thau rổ vuông Yoko 27cm",
        "description": "Quà vật lý",
        "points": 1846500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ đồ ăn dặm Amori",
        "description": "Quà vật lý",
        "points": 2951500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ghế nhà tắm Notoro",
        "description": "Quà vật lý",
        "points": 1549000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Kệ treo bàn chải đánh răng đa năng Nachi 4 cốc",
        "description": "Quà vật lý",
        "points": 3291500,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Tai nghe Bluetooth AirPods 3 Lightning Charge",
        "description": "Quà vật lý",
        "points": 45970411,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bao da hộ chiếu/Passport cover",
        "description": "Quà vật lý",
        "points": 2830000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lót ly gốm/Ceramic coaster",
        "description": "Quà vật lý",
        "points": 2965000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ caro",
        "description": "Quà vật lý",
        "points": 10210000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ Domino Da Sáp",
        "description": "Quà vật lý",
        "points": 9400000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ Tỷ Phú Gỗ Sài Gòn - Wooden Saigonopoly",
        "description": "Quà vật lý",
        "points": 30748320,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ Tỷ Phú Sài Gòn Canvas",
        "description": "Quà vật lý",
        "points": 11458000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ Cá Ngựa Thành Troy",
        "description": "Quà vật lý",
        "points": 35734070,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ tướng",
        "description": "Quà vật lý",
        "points": 35906305,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ Tỷ Phú Gỗ Hà Nội - Wooden Hanoinopoly",
        "description": "Quà vật lý",
        "points": 30748320,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ Tỷ Phú Hà Nội Canvas - Canvas Hanoiopoly",
        "description": "Quà vật lý",
        "points": 11458000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ vua/Chess",
        "description": "Quà vật lý",
        "points": 41426890,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bài Poker Đặc Biệt",
        "description": "Quà vật lý",
        "points": 44998500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ Cá Ngựa Lumina",
        "description": "Quà vật lý",
        "points": 23269695,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ Đam Nam Châm Gỗ",
        "description": "Quà vật lý",
        "points": 41517540,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cờ Vua Lumina Phiên bản Helio/Monochrome",
        "description": "Quà vật lý",
        "points": 23269695,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bản đồ tranh gỗ/City map",
        "description": "Quà vật lý",
        "points": 11911250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sổ bìa da/Leather notebook",
        "description": "Quà vật lý",
        "points": 2245000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Túi vải/tote bags",
        "description": "Quà vật lý",
        "points": 3235000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Bình giữ nhiệt Elmich inox 304 700ml EL3665",
        "description": "Quà vật lý",
        "points": 5971000,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Cốc đôi giữ nhiệt inox 304 Elmich EL8020 dung tích 360ml",
        "description": "Quà vật lý",
        "points": 5805000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình đựng thức ăn giữ nhiệt Inox 304 Elmich EL-8291BW dung tích 470ml",
        "description": "Quà vật lý",
        "points": 5845000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay sinh tố cầm tay Smartcook EDA-0849",
        "description": "Quà vật lý",
        "points": 11458000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Ấm đun nước siêu tốc Smartcook 1.8 L KES-3855",
        "description": "Quà vật lý",
        "points": 4855000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Nồi áp suất Smartcook PCS-1803 (2.5L)",
        "description": "Quà vật lý",
        "points": 13738750,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy làm sữa hạt Elmich CBE-3902",
        "description": "Quà vật lý",
        "points": 29134750,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Vỉ nướng điện Smartcook EDA-0826",
        "description": "Quà vật lý",
        "points": 9031000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Vỉ nướng điện Elmich EGE-3641OL",
        "description": "Quà vật lý",
        "points": 17693950,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ hộp đựng gia vị thủy tinh 9 món Smartcook SM-8401OL",
        "description": "Quà vật lý",
        "points": 6844000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi lẩu 2 khay Bear SB-NL45K",
        "description": "Quà vật lý",
        "points": 18605420,
        "type": "Mass",
        "icon": "🍲"
    },
    {
        "name": "Hộp Cơm Điện Bear SB-HC09L",
        "description": "Quà vật lý",
        "points": 6421000,
        "type": "Mass",
        "icon": "🍱"
    },
    {
        "name": "Hộp Cơm Điện Bear SB-HC12L",
        "description": "Quà vật lý",
        "points": 5971000,
        "type": "Mass",
        "icon": "🍱"
    },
    {
        "name": "Đế làm nóng Bear DRBD-C16J5",
        "description": "Quà vật lý",
        "points": 5260000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay 0.3L Bear GR-B03V2",
        "description": "Quà vật lý",
        "points": 6160000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy xay 0.6L Bear GR-B06V1",
        "description": "Quà vật lý",
        "points": 6880000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Bộ đũa nhựa phủ Nano Bear CX- E0102",
        "description": "Quà vật lý",
        "points": 2191000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ đũa gỗ thủ công Bear CX-E0103",
        "description": "Quà vật lý",
        "points": 1831000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thớt Bear CX-E0023 size S",
        "description": "Quà vật lý",
        "points": 2641000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thớt Bear CX-E0023 size M",
        "description": "Quà vật lý",
        "points": 2911000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cân điện tử thông minh đo chỉ số sức khoẻ Rapido RSB02-S",
        "description": "Quà vật lý",
        "points": 4090000,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Cân điện tử thông minh đo chỉ số sức khoẻ Rapido RSF02-S",
        "description": "Quà vật lý",
        "points": 4270000,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Cân điện tử thông minh đo chỉ số sức khoẻ Rapido RSB04-S",
        "description": "Quà vật lý",
        "points": 8338000,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Bàn chải điện thông minh RST-15CW",
        "description": "Quà vật lý",
        "points": 6790000,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Sản phẩm bàn chải điện RST-15WB (Đế sạc – hộp đựng thời trang)",
        "description": "Quà vật lý",
        "points": 8320000,
        "type": "Mass",
        "icon": "👕"
    },
    {
        "name": "Tăm nước Rapido RWW – 300",
        "description": "Quà vật lý",
        "points": 9490000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tăm nước Rapido RWB – 300",
        "description": "Quà vật lý",
        "points": 9490000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy ảnh Instax mini 12",
        "description": "Quà vật lý",
        "points": 23681520,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ấm đun siêu tốc Elmich 1,5L KEE-3868",
        "description": "Quà vật lý",
        "points": 7681000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Ấm đun nước siêu tốc Elmich 1,7L KEE 1774",
        "description": "Quà vật lý",
        "points": 8581000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ thớt nhựa đa năng Smartcook SM 8403",
        "description": "Quà vật lý",
        "points": 4108000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay sinh tố cầm tay Elmich BLE 3890",
        "description": "Quà vật lý",
        "points": 8671000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy sấy tóc Elmich HDE-1813",
        "description": "Quà vật lý",
        "points": 4045000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn là hơi nước Elmich SIE-3434",
        "description": "Quà vật lý",
        "points": 7591000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn là hơi nước Elmich SIE-3435",
        "description": "Quà vật lý",
        "points": 8230000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hộp cơm giữ nhiệt văn phòng Inox 304 Emich EL8293 dung tích 1.8 Lit",
        "description": "Quà vật lý",
        "points": 11361400,
        "type": "Mass",
        "icon": "💼"
    },
    {
        "name": "Hộp cơm giữ nhiệt văn phòng Inox 304 Emich EL8294 dung tích 2 Lit",
        "description": "Quà vật lý",
        "points": 13173400,
        "type": "Mass",
        "icon": "💼"
    },
    {
        "name": "Bình giữ nhiệt gia đình inox 304 Elmich EL8298 dung tích 900ml",
        "description": "Quà vật lý",
        "points": 5530000,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Bình giữ nhiệt gia đình inox 304 Elmich EL8299 dung tích 900m",
        "description": "Quà vật lý",
        "points": 5530000,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Cốc giữ nhiệt inox 304 Elmich EL8300G dung tích 420ml",
        "description": "Quà vật lý",
        "points": 5140000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cốc giữ nhiệt inox 304 Elmich EL8300W dung tích 420ml",
        "description": "Quà vật lý",
        "points": 5140000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ nồi chảo chống dính Elmich Baby EL 1169AP",
        "description": "Quà vật lý",
        "points": 7220500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo chống dính full induction Elmich Hera EL 8106GA size 24cm",
        "description": "Quà vật lý",
        "points": 6331000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo chống dính full induction Elmich Hera EL 8107GA size 26cm",
        "description": "Quà vật lý",
        "points": 6871000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Ba lô Easy Go Mech-Rex Dino",
        "description": "Quà vật lý",
        "points": 5358500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ba lô Easy Go Dragon Gaming",
        "description": "Quà vật lý",
        "points": 5358500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ba lô Easy Go Emoji World",
        "description": "Quà vật lý",
        "points": 5358500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ba lô Mini Active Sport",
        "description": "Quà vật lý",
        "points": 5539000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ba lô Mini Fairy Forest",
        "description": "Quà vật lý",
        "points": 5539000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bóp viết Classic Active Sport",
        "description": "Quà vật lý",
        "points": 2556000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bóp viết Classic Mech-Rex Dino",
        "description": "Quà vật lý",
        "points": 2556000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bóp viết Classic Emoji World",
        "description": "Quà vật lý",
        "points": 2556000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Em Vàng size 6",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Em Vàng size 8",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Em Vàng size 10",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Em Vàng size S",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Nhà Bút size 6",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Nhà Bút size 8",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Nhà Bút size 10",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Bút chì size 6",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Bút Chì size 8",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Bút Chì size 10",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Gấu Bông Anh Đỏ",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Gấu Bông Anh Xanh",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Gấu Bông Bút Chì",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Bút Sáp Dầu Nhà Bút",
        "description": "Quà vật lý",
        "points": 1057000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo Bút Chì - Cam",
        "description": "Quà vật lý",
        "points": 4081000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo Nhà Bút - Tím",
        "description": "Quà vật lý",
        "points": 4081000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Xếp Hình Nhà Bút Bản Đồ Việt Nam",
        "description": "Quà vật lý",
        "points": 2362000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Xếp Hình Nhà Bút Bản Đồ Thế Giới",
        "description": "Quà vật lý",
        "points": 2362000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tượng Tô Màu Anh Xanh",
        "description": "Quà vật lý",
        "points": 1471000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tượng Tô Màu Anh Đỏ",
        "description": "Quà vật lý",
        "points": 1471000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tượng Tô Màu Bút Chì",
        "description": "Quà vật lý",
        "points": 1471000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tượng Tô Màu Em Vàng",
        "description": "Quà vật lý",
        "points": 1471000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Truyện tranh Chúng mình là gia đình Bút",
        "description": "Quà vật lý",
        "points": 985000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Truyện tranh Buổi cắm trại",
        "description": "Quà vật lý",
        "points": 985000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Truyện tranh Nhổ củ cải",
        "description": "Quà vật lý",
        "points": 985000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Truyện tranh Một lần bán rau củ",
        "description": "Quà vật lý",
        "points": 985000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Truyện tranh Chúng mình là gia đình & Bút Sáp Dầu Nhà Bút",
        "description": "Quà vật lý",
        "points": 1462000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Truyện tranh Buổi cắm trại  & Bút Sáp Dầu Nhà Bút",
        "description": "Quà vật lý",
        "points": 1462000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Truyện tranh Nhổ củ cải  & Bút Sáp Dầu Nhà Bút",
        "description": "Quà vật lý",
        "points": 1462000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Truyện tranh Một lần bán rau củ  & Bút Sáp Dầu Nhà Bút",
        "description": "Quà vật lý",
        "points": 1462000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Đồ Ăn Khủng Long Yummy",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Robot Hoạt Hình",
        "description": "Quà vật lý",
        "points": 4190000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Trò Chơi Trí Uẩn Tangram",
        "description": "Quà vật lý",
        "points": 2432500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đàn Mộc Cầm Chú Gấu",
        "description": "Quà vật lý",
        "points": 3572500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hộp Nhạc Gánh Xiếc Kì Diệu",
        "description": "Quà vật lý",
        "points": 5425000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Game Phiêu Lưu Đại Dương",
        "description": "Quà vật lý",
        "points": 3287500,
        "type": "Mass",
        "icon": "🎮"
    },
    {
        "name": "Bộ Cờ Câu Cá 2 Trong 1",
        "description": "Quà vật lý",
        "points": 2812500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xếp Hình Trinh Thám Trong Không Gian",
        "description": "Quà vật lý",
        "points": 3382500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Xếp Hình Khu Rừng Của Bé",
        "description": "Quà vật lý",
        "points": 3382500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xếp Hình Mini Mèo Con & Cuộn Len",
        "description": "Quà vật lý",
        "points": 1767500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xếp Hình Mini Quái Vật Trốn Tìm",
        "description": "Quà vật lý",
        "points": 1767500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sách Cào 8 Mảnh - Hoàng Tử",
        "description": "Quà vật lý",
        "points": 2195000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "Trò Chơi Vẽ Tranh Nối Điểm",
        "description": "Quà vật lý",
        "points": 2622500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trò Chơi Ghi Nhớ Cho Bé Trai",
        "description": "Quà vật lý",
        "points": 2622500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trò Chơi Câu Cá Trí Nhớ",
        "description": "Quà vật lý",
        "points": 2480000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Đồ Chơi Logic Game- Trang Trại",
        "description": "Quà vật lý",
        "points": 3192500,
        "type": "Mass",
        "icon": "🎮"
    },
    {
        "name": "Boardgame Mèo Vờn Chuột",
        "description": "Quà vật lý",
        "points": 3097500,
        "type": "Mass",
        "icon": "🎮"
    },
    {
        "name": "Boardgame Giải Cứu Chú Rắn",
        "description": "Quà vật lý",
        "points": 3240000,
        "type": "Mass",
        "icon": "🎮"
    },
    {
        "name": "Boardgame Giải Cứu Chuột Con",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "🎮"
    },
    {
        "name": "Bộ Ngỡ ngàng khám phá (3 cuốn)",
        "description": "Quà vật lý",
        "points": 1663000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Chẳng Có Gì Đáng Sợ (6 cuốn)",
        "description": "Quà vật lý",
        "points": 2404000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Ú Òa, Mở Ra! (3 cuốn)",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Vì Ngôi Nhà Trái Đất (4 cuốn)",
        "description": "Quà vật lý",
        "points": 1568000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo bé thỏa sức tưởng tượng",
        "description": "Quà vật lý",
        "points": 2784000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Storytime - Truyện hay rèn luyện kĩ năng",
        "description": "Quà vật lý",
        "points": 3525000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Storytime - Truyện hay phát triển trí tuệ",
        "description": "Quà vật lý",
        "points": 3525000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo bi bô bé hỏi",
        "description": "Quà vật lý",
        "points": 3620000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo làm việc tốt không khó",
        "description": "Quà vật lý",
        "points": 1872000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo kĩ năng ứng xử bạn bè",
        "description": "Quà vật lý",
        "points": 2518000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chảo chiên sâu lòng Tefal Cook Healthy 26cm",
        "description": "Quà vật lý",
        "points": 5908000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chống dính Tefal Sesations 18cm",
        "description": "Quà vật lý",
        "points": 5422000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy sấy tóc panasonic EH.ND37.P645",
        "description": "Quà vật lý",
        "points": 10012000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xiaomi Smart Camera C200",
        "description": "Quà vật lý",
        "points": 9595500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xiaomi Smart Camera C300",
        "description": "Quà vật lý",
        "points": 13894810,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xiaomi Smart Camera C400",
        "description": "Quà vật lý",
        "points": 16768510,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe không dây Xiaomi Redmi Buds 4",
        "description": "Quà vật lý",
        "points": 15810610,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Bluetooth TWS Xiaomi Redmi Buds 4 Lite",
        "description": "Quà vật lý",
        "points": 8085000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cân Xiaomi Compositson Scale 2",
        "description": "Quà vật lý",
        "points": 7205000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cân điện tử Xiaomi Smart Scale 2 WHITE",
        "description": "Quà vật lý",
        "points": 4355000,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Đèn ngủ Thông minh Xiaomi Mi Lamp 2",
        "description": "Quà vật lý",
        "points": 9130000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn Chải Điện Xiaomi Mi Smart Electric Toothbrush T500",
        "description": "Quà vật lý",
        "points": 12049010,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Lõi lọc thay thế Xiaomi Smart Air Purifier 4 Lite Filter",
        "description": "Quà vật lý",
        "points": 9105000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thiết bị định tuyến mạng không dây Xiaomi Mi Wifi Range Extender AC1200 EU DVB4270GL RA75",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Củ sạc nhanh Mi 33W Wall Charger 1A1C",
        "description": "Quà vật lý",
        "points": 4855000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Pin sạc dự phòng Xiaomi Power Bank 3 10.000mAh Ultra Compact",
        "description": "Quà vật lý",
        "points": 7295000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Pin sạc dự phòng Xiaomi Redmi 10000mAh",
        "description": "Quà vật lý",
        "points": 4990000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Pin sạc dự phòng sạc nhanh Xiaomi 22.5W Power Bank 10000mAh",
        "description": "Quà vật lý",
        "points": 5890000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sạc dự phòng Xiaomi 33w Power Bank 10000mah Pocket Edition Pro",
        "description": "Quà vật lý",
        "points": 10390000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy chiếu Xiaomi Mi Smart Projector 2",
        "description": "Quà vật lý",
        "points": 153998160,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Cạo Râu Xiaomi Mi S500",
        "description": "Quà vật lý",
        "points": 12936910,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Loa Bluetooth Xiaomi Mi Portable Bluetooth Speaker 16W",
        "description": "Quà vật lý",
        "points": 9985000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Robot hút bụi lau nhà Xiaomi Vacuum E10",
        "description": "Quà vật lý",
        "points": 62917710,
        "type": "Mass",
        "icon": "🤖"
    },
    {
        "name": "Robot hút bụi lau nhà Xiaomi Vacuum Mop S10",
        "description": "Quà vật lý",
        "points": 82075710,
        "type": "Mass",
        "icon": "🤖"
    },
    {
        "name": "Máy hút bụi cầm tay Xiaomi Mi Vacuum Cleaner G9 Plus",
        "description": "Quà vật lý",
        "points": 62885260,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Nồi chiên không dầu Xiaomi Smart Air Fryer Pro 4L",
        "description": "Quà vật lý",
        "points": 29726260,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chuột không dây Xiaomi Mi Dual Mode Wireless Silent",
        "description": "Quà vật lý",
        "points": 4285000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dây Cáp Sạc Xiaomi Mi Type-C to Lightning Cable 1m",
        "description": "Quà vật lý",
        "points": 3895500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sạc dự phòng Xiaomi Mi 50W Power Bank 20000mAh",
        "description": "Quà vật lý",
        "points": 14852710,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Quạt tháp thông minh Xiaomi Mi Smart Tower Fan",
        "description": "Quà vật lý",
        "points": 29691210,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy hút bụi cầm tay Xiaomi Mi Vaccum Cleaner Light",
        "description": "Quà vật lý",
        "points": 34180710,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Bàn Chải Sóng Âm Điện Flyco FT7108VN",
        "description": "Quà vật lý",
        "points": 8523895,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Bàn Chải Sóng Âm Điện Flyco FT1701VN",
        "description": "Quà vật lý",
        "points": 7198438,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Máy Cạo Râu Flyco 2 Lưỡi Kép Chống Thấm Nước FS181VN",
        "description": "Quà vật lý",
        "points": 4105705,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Máy Cạo Râu Flyco 3 Lưỡi Kép Chống Thấm Nước FS165VN",
        "description": "Quà vật lý",
        "points": 8965705,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Tông Đơ Hớt Tóc Flyco FC1902VN",
        "description": "Quà vật lý",
        "points": 5431162,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Sấy Tóc Flyco FH1622VN",
        "description": "Quà vật lý",
        "points": 4105705,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Tỉa Lông Mũi Flyco Chống Thấm Nước FS5600VN",
        "description": "Quà vật lý",
        "points": 4989343,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Máy Tỉa Lông Mũi Coclear WL2604",
        "description": "Quà vật lý",
        "points": 1828872,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Làm Sạch Lông Coclear Tông Đơ Kép Chống Thấm Nước CS5509",
        "description": "Quà vật lý",
        "points": 5431162,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bàn Chải Sóng Âm Điện Cho Trẻ Nhỏ Coclear CT6601",
        "description": "Quà vật lý",
        "points": 3398800,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Bàn Chải Sóng Âm Điện Cho Trẻ Nhỏ Coclear CT6602",
        "description": "Quà vật lý",
        "points": 2868619,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Lọc Nước Tại Vòi Joyoung Lõi Lọc 5 Cấp Độ",
        "description": "Quà vật lý",
        "points": 557892649999999,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Sấy Tóc Coclear CH6613",
        "description": "Quà vật lý",
        "points": 3133705,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Sấy Tóc Coclear CH6289",
        "description": "Quà vật lý",
        "points": 3663895,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi Cơm Điện Mini Coclear CR6901",
        "description": "Quà vật lý",
        "points": 8893895,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Tai nghe RAIL TRUE WIRELESS - (Đen, Trắng)",
        "description": "Quà vật lý",
        "points": 24517500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe SMOKIN BUDS TRUE WIRELESS - Đen",
        "description": "Quà vật lý",
        "points": 8085000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe CRUSHER ANC 2 - Đen",
        "description": "Quà vật lý",
        "points": 62817500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thiết bị matxa Theragun Mini G2",
        "description": "Quà vật lý",
        "points": 62863000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thiết bị matxa Theragun Elite",
        "description": "Quà vật lý",
        "points": 115538180,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thiết bị matxa Theragun Pro - (Đen, Đỏ)",
        "description": "Quà vật lý",
        "points": 149271000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đế sạc không dây đa thiết bị",
        "description": "Quà vật lý",
        "points": 25792500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thiết bị matxa Wave Roller",
        "description": "Quà vật lý",
        "points": 43769000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thiết bị matxa Wave Duo",
        "description": "Quà vật lý",
        "points": 28537800,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thiết bị matxa Wave Solo",
        "description": "Quà vật lý",
        "points": 24535000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ nồi Korea King KS-GL4TCI",
        "description": "Quà vật lý",
        "points": 48665000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi Inox 5 lớp đáy liền Korea King KP-18S5PLY",
        "description": "Quà vật lý",
        "points": 17411000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi Inox 5 lớp đáy liền Korea King KP-20S5PLY",
        "description": "Quà vật lý",
        "points": 19323000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi Inox 5 lớp đáy liền Korea King KP-22S5PLY",
        "description": "Quà vật lý",
        "points": 21316200,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi Inox 5 lớp đáy liền Korea King KP-24S5PLY",
        "description": "Quà vật lý",
        "points": 22312800,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Vỉ nướng điện Korea King KGS-253",
        "description": "Quà vật lý",
        "points": 25230800,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy ép trái cây Korea King PJ-800BS",
        "description": "Quà vật lý",
        "points": 24424800,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chảo nướng chống dính Korea King KGP-32MHI",
        "description": "Quà vật lý",
        "points": 11169000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo không dính Diamond Premium Korea King KFP-20DI",
        "description": "Quà vật lý",
        "points": 6815000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo Phủ Colormic dùng cho các loại bếp (Cạn) KFP - 20CI",
        "description": "Quà vật lý",
        "points": 7400000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo Phủ Colormic dùng cho các loại bếp ( Cạn ) KFP - 26CI",
        "description": "Quà vật lý",
        "points": 8210000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo Phủ Colormic dùng cho các loại bếp ( Sâu ) KW - 24CI",
        "description": "Quà vật lý",
        "points": 8300000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo Phủ Colormic dùng cho các loại bếp ( Sâu ) KW - 26CI",
        "description": "Quà vật lý",
        "points": 8750000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Túi sơ cứu Hero ( màu đen cam/ xanh vàng/ hologram)",
        "description": "Quà vật lý",
        "points": 4047500,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Gối Thảo Mộc Chườm - Lưng Bụng",
        "description": "Quà vật lý",
        "points": 6880000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Gối Thảo Mộc Chườm Vai - Cổ - Gáy 1Life",
        "description": "Quà vật lý",
        "points": 6880000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Gối Thảo Mộc Chườm Nóng - Lạnh",
        "description": "Quà vật lý",
        "points": 4000000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Gối Thảo Mộc - Chườm Mắt",
        "description": "Quà vật lý",
        "points": 2560000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Set 04 khẩu trang chống bụi mịn Airphin cho người lớn",
        "description": "Quà vật lý",
        "points": 2062000,
        "type": "Mass",
        "icon": "😷"
    },
    {
        "name": "Set 04 khẩu trang chống bụi mịn Airphin cho trẻ em",
        "description": "Quà vật lý",
        "points": 2062000,
        "type": "Mass",
        "icon": "😷"
    },
    {
        "name": "Vali American Tourister At Linex Spinner màu titan size 20",
        "description": "Quà vật lý",
        "points": 31187000,
        "type": "Mass",
        "icon": "🧳"
    },
    {
        "name": "Máy massage Bear MA-B01V1",
        "description": "Quà vật lý",
        "points": 10100000,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Bình đun nước giữ nhiệt Bear KE-B30V1 - pink",
        "description": "Quà vật lý",
        "points": 14699000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chảo ELMICH chống dính cao cấp đáy - 26cm",
        "description": "Quà vật lý",
        "points": 4601000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy xay đa năng Elmich",
        "description": "Quà vật lý",
        "points": 15528650,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Ấm đun nước bằng inox 304 Elmich 3L EL3373",
        "description": "Quà vật lý",
        "points": 8107500,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Cốc giữ nhiệt Elmich inox 304 470ml EL3668",
        "description": "Quà vật lý",
        "points": 4475000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cốc giữ nhiệt Elmich inox 304 890ml EL3677",
        "description": "Quà vật lý",
        "points": 5735000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn chải điện Hailo Toothbrush",
        "description": "Quà vật lý",
        "points": 13027500,
        "type": "Mass",
        "icon": "🪥"
    },
    {
        "name": "Máy Rửa Mặt Dành Cho Da Nhạy Cảm Halio Sensitive Facial Cleansing & Massaging Device",
        "description": "Quà vật lý",
        "points": 8465000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Rửa Mặt Halio Facial Cleansing & Massaging Device",
        "description": "Quà vật lý",
        "points": 6470000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo 10 khẩu trang bông kháng khuẩn Hanvico",
        "description": "Quà vật lý",
        "points": 2830000,
        "type": "Mass",
        "icon": "😷"
    },
    {
        "name": "Đai chườm lưng thảo dược làm nóng bằng điện",
        "description": "Quà vật lý",
        "points": 11585785,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đai chườm vai thảo dược làm nóng bằng điện",
        "description": "Quà vật lý",
        "points": 10381000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đai chườm cổ thảo dược làm nóng bằng điện",
        "description": "Quà vật lý",
        "points": 5975500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đai chườm gối thảo dược làm nóng bằng điện",
        "description": "Quà vật lý",
        "points": 8995000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Dụng cụ băm rau củ quả QUICK CHOPPER, hiệu Lock&Lock, Size L, 125*142mm",
        "description": "Quà vật lý",
        "points": 2514000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ dao nhà bếp 6 món Lock&Lock CKK101S01",
        "description": "Quà vật lý",
        "points": 3774000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nhiệt kế đo trán Omron MC 720",
        "description": "Quà vật lý",
        "points": 9722500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Đo Huyết Áp Tự Động HEM- 7156",
        "description": "Quà vật lý",
        "points": 14538100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy đo huyết áp cổ tay HEM 6161",
        "description": "Quà vật lý",
        "points": 9390000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo 03 đôi tất nữ cổ ngắn",
        "description": "Quà vật lý",
        "points": 1862500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo 03 đôi tất cổ cao công sở cho nam",
        "description": "Quà vật lý",
        "points": 2261500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo 02 đôi tất công sở nam modal họa tiết trám chìm",
        "description": "Quà vật lý",
        "points": 2461000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Vali Samsonite Hifi Spinner màu đỏ size 20",
        "description": "Quà vật lý",
        "points": 54642000,
        "type": "Mass",
        "icon": "🧳"
    },
    {
        "name": "Vali Samsonite Hifi Spinner màu xanh đen size 20",
        "description": "Quà vật lý",
        "points": 54642000,
        "type": "Mass",
        "icon": "🧳"
    },
    {
        "name": "Vali Samsonite Hifi Spinner màu đen size 20",
        "description": "Quà vật lý",
        "points": 54642000,
        "type": "Mass",
        "icon": "🧳"
    },
    {
        "name": "Máy hút bụi kháng khuẩn UV VCS-3924OL",
        "description": "Quà vật lý",
        "points": 17782760,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Áo mưa thông minh bảo vệ toàn diện Sơn Thủy K26",
        "description": "Quà vật lý",
        "points": 2520550,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo mưa đơn siêu nhẹ Sơn Thủy K8",
        "description": "Quà vật lý",
        "points": 2207050,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo mưa đôi siêu nhẹ Sơn Thủy K8",
        "description": "Quà vật lý",
        "points": 2520550,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thảo dược gội đầu Nopoo 20g",
        "description": "Quà vật lý",
        "points": 1102500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Gội đầu thảo dược Nếp xưa - bán đong 450g kèm 01 túi lọc",
        "description": "Quà vật lý",
        "points": 2337500,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Rửa mặt và Massage mặt Nét Mộc 30g",
        "description": "Quà vật lý",
        "points": 1482500,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Rửa mặt và Massage mặt Nét Mộc 135g",
        "description": "Quà vật lý",
        "points": 2765000,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Ngâm chân thảo dược",
        "description": "Quà vật lý",
        "points": 1910000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xông tắm thảo dược 180g",
        "description": "Quà vật lý",
        "points": 1340000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dưỡng mặt đêm Nét Mộc 25ml",
        "description": "Quà vật lý",
        "points": 3810000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dưỡng tóc thơm Nếp Xưa 25ml",
        "description": "Quà vật lý",
        "points": 3905000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lược gỗ",
        "description": "Quà vật lý",
        "points": 1197500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lược sừng - Cán dài",
        "description": "Quà vật lý",
        "points": 1482500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lược sừng Vuông",
        "description": "Quà vật lý",
        "points": 1482500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nước súc miệng chà răng Vườn Trầu - 1.3 lít",
        "description": "Quà vật lý",
        "points": 2455000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xe tải nhiều ngăn - Cảnh sát (nhỏ)",
        "description": "Quà vật lý",
        "points": 2891000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ba lô Easy Go - L.O.L Surprise Glee Club",
        "description": "Quà vật lý",
        "points": 5105500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ba lô Mini - L.O.L Surprise Glee Club",
        "description": "Quà vật lý",
        "points": 5865500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "BA LÔ COMPACT - SIÊU XE DŨNG MÃNH",
        "description": "Quà vật lý",
        "points": 6055500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "BA LÔ COMPACT - MY LITTLE PONY SỨC MẠNH TÌNH BẠN",
        "description": "Quà vật lý",
        "points": 6055500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Kool Urban - Ba lô Roller Hồng",
        "description": "Quà vật lý",
        "points": 7290500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dụng cụ làm kem đơn giản",
        "description": "Quà vật lý",
        "points": 3490500,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ chăn ga gối gấp gọn dùng văn phòng - Hanvico",
        "description": "Quà vật lý",
        "points": 4407500,
        "type": "Mass",
        "icon": "💼"
    },
    {
        "name": "Đệm mát cao cấp Cool Mattress",
        "description": "Quà vật lý",
        "points": 17123250,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ chăn ga gối DLP 180*200 (bao gồm 1 vỏ chăn đông 200*220, 1 ga chun 180*200, 2 vỏ gối 45*65)",
        "description": "Quà vật lý",
        "points": 21719250,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "Bộ chăn ga gối MY70 180x200",
        "description": "Quà vật lý",
        "points": 29570750,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "Bộ chăn ga gối MY71, MY73 180x200",
        "description": "Quà vật lý",
        "points": 21336250,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "Combo ga chun, vỏ gối CT T 180x200",
        "description": "Quà vật lý",
        "points": 9917500,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Combo ga chun, vỏ gối DLP 180x200",
        "description": "Quà vật lý",
        "points": 10535000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Bộ chăn ga gối BS96, BS97 180x200",
        "description": "Quà vật lý",
        "points": 49965500,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "Bộ chăn ga gối BS84, BS85, BS86 180x200",
        "description": "Quà vật lý",
        "points": 46135500,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "2 Ruột gối ép HVC 45x65",
        "description": "Quà vật lý",
        "points": 3220000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Ruột chăn micro 200x220",
        "description": "Quà vật lý",
        "points": 11186750,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "2 Ruột gối micro 45x65 (đóng lẻ 1c/ túi)",
        "description": "Quà vật lý",
        "points": 6260000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Bảo vệ đệm 1.6x2m",
        "description": "Quà vật lý",
        "points": 5295000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bảo vệ đệm 1.8x2m",
        "description": "Quà vật lý",
        "points": 5655000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ khăn cotton luxury",
        "description": "Quà vật lý",
        "points": 3441000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Apple Watch Series 8 GPS 41mm - Viền nhôm dây cao su - VN/A",
        "description": "Quà vật lý",
        "points": 115490220,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Điện thoại iPhone 13 128GB",
        "description": "Quà vật lý",
        "points": 192310373,
        "type": "Mass",
        "icon": "📱"
    },
    {
        "name": "Điện thoại iPhone 14 128GB",
        "description": "Quà vật lý",
        "points": 217548570,
        "type": "Mass",
        "icon": "📱"
    },
    {
        "name": "Máy tính bảng iPad Pro M2 11 inch WiFi 128GB",
        "description": "Quà vật lý",
        "points": 232619100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Bluetooth AirPods Pro (2nd Gen)",
        "description": "Quà vật lý",
        "points": 67129920,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Apple EarPods Lightning",
        "description": "Quà vật lý",
        "points": 7550000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tinh dầu Hương Rừng - Vỏ Bưởi 10ml",
        "description": "Quà vật lý",
        "points": 1980000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tinh dầu Hương Rừng - Tràm gió 10ml",
        "description": "Quà vật lý",
        "points": 1552500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tinh dầu Hương Rừng - Màng tang Lá 10ml",
        "description": "Quà vật lý",
        "points": 2075000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ chăn ga gối BSH105, BSH106,BSH107, BSH110 180*200",
        "description": "Quà vật lý",
        "points": 47471750,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "Bộ chăn ga gối MY77 180x200",
        "description": "Quà vật lý",
        "points": 35024250,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "Bộ chăn ga gối MY78 180x200",
        "description": "Quà vật lý",
        "points": 34354000,
        "type": "Mass",
        "icon": "🛌"
    },
    {
        "name": "Bóp viết Classic - Alpaca Tinh Nghịch Hồng",
        "description": "Quà vật lý",
        "points": 2445500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo Thế Giới Trò Chơi",
        "description": "Quà vật lý",
        "points": 4374000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tinh dầu Hương Rừng - Chùa dù 10ml",
        "description": "Quà vật lý",
        "points": 2075000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cân sức khỏe thông minh Yunmai mini M1501",
        "description": "Quà vật lý",
        "points": 4990000,
        "type": "Mass",
        "icon": "🏥"
    },
    {
        "name": "Robot hút bụi thông minh N10",
        "description": "Quà vật lý",
        "points": 81243000,
        "type": "Mass",
        "icon": "🤖"
    },
    {
        "name": "Quạt để bàn mini Xiaomi F5 Fan",
        "description": "Quà vật lý",
        "points": 4522500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình giữ nhiệt INOX 304 ELMICH EL8295W dung tích 500ML",
        "description": "Quà vật lý",
        "points": 3700000,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Máy cạo râu ES534DP527",
        "description": "Quà vật lý",
        "points": 2660500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chăn 4 mùa Akemi All Season Tencel Modal Quilt Cover, 1 cái - Queen (2.1mx2.1m)",
        "description": "Quà vật lý",
        "points": 288440365,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Chăn 4 mùa Akemi All Season Tencel Modal Quilt Cover, 1 cái - King (2.4mx2.1m)",
        "description": "Quà vật lý",
        "points": 335420357,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ nệm cuộn văn phòng Ai By Akemi Cozy Comfy Rollaway, gồm 3 món",
        "description": "Quà vật lý",
        "points": 90352225,
        "type": "Mass",
        "icon": "🍦"
    },
    {
        "name": "Bộ ga và Vỏ gối Studio One Cotton Pure, gồm 4 món - Queen (1.6mx2m)",
        "description": "Quà vật lý",
        "points": 117612435,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Bộ ga và Vỏ gối Studio One Cotton Pure, gồm 4 món - King (1.8mx2m)",
        "description": "Quà vật lý",
        "points": 127008357,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Nước Hoa Ô Tô Cao Cấp Bullsone Grasse Objet English Verbena (100ml)",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô Cao Cấp Bullsone Grasse Objet White Musk (100ml)",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô Cao Cấp Bullsone Grasse Blue Edition Apple Mango 100ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô Cao Cấp Bullsone Grasse Blue Edition Sicilian Lime 100ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô Cao Cấp Bullsone Grasse Grapefruit & Peony 105ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô Cao Cấp Bullsone Grasse Lime & Verbena 105ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô Cao Cấp Bullsone Grasse Apple Cider 105ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô Cao Cấp Bullsone Grasse Pure Cotton 105ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô Cao Cấp Bullsone Grasse Pear & Freesia 105ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô cao cấp Bullsone Grasse L'Esterel - Bulgarian Rose 110ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô cao cấp Bullsone Grasse L'Esterel - Naples Blue 110ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô cao cấp Bullsone Grasse L'Esterel - Aqua Wave 110ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nước Hoa Ô Tô cao cấp Bullsone Grasse L&#39;Esterel - White Lily Musk 110ml",
        "description": "Quà vật lý",
        "points": 4441000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Máy bơm lốp xe khẩn cấp 12V 12266 Michelin",
        "description": "Quà vật lý",
        "points": 17065600,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy bơm & vá lốp xe khẩn cấp 12V 5818 Michelin",
        "description": "Quà vật lý",
        "points": 16522100,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy bơm lốp xe khẩn cấp 12V 2 piston 12314 Michelin",
        "description": "Quà vật lý",
        "points": 25106600,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy bơm lốp xe khẩn cấp 12V 2201 Michelin",
        "description": "Quà vật lý",
        "points": 13261200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy hút bụi ôtô 12V ML-204 Michelin",
        "description": "Quà vật lý",
        "points": 13170600,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Máy bơm lốp xe khẩn cấp 3321 Michelin",
        "description": "Quà vật lý",
        "points": 15254000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy bơm lốp xe khẩn cấp M2208S Michelin",
        "description": "Quà vật lý",
        "points": 21413400,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy lọc không khí ML19 Michelin",
        "description": "Quà vật lý",
        "points": 20507600,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cảm biến áp suất lốp,TPMS năng lượng mặt trời với 4 cảm biến bên ngoài 4834 Michelin",
        "description": "Quà vật lý",
        "points": 27210500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Pin xạc dự phòng và Kích Bình 4165 Michelin",
        "description": "Quà vật lý",
        "points": 37717800,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ đo áp suất & độ sâu gai lốp kỹ thuật số M2210 Michelin",
        "description": "Quà vật lý",
        "points": 7420000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đèn cảnh báo an toàn 0410 Michelin",
        "description": "Quà vật lý",
        "points": 7960000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy làm sữa hạt – Xay nấu đa năng TOTORI TT-CB02",
        "description": "Quà vật lý",
        "points": 30714000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi chiên không dầu TOTORI TT-AFO12E 12 lít",
        "description": "Quà vật lý",
        "points": 30674500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chiên không dầu TOTORI TT-AFO12M 12 lít",
        "description": "Quà vật lý",
        "points": 29034500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Quạt đứng TOTORI TT-FD40AC",
        "description": "Quà vật lý",
        "points": 14468800,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay đa năng TOTORI TT-BL345",
        "description": "Quà vật lý",
        "points": 9309000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy xay đa năng TOTORI TT-BL245",
        "description": "Quà vật lý",
        "points": 7589000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Gấu Bông Em Vàng",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Hộp Nhạc Nông Trại Vui Vẻ",
        "description": "Quà vật lý",
        "points": 5595000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Set 5 đồ trang trí Noel mix màu (Cây thông, trái tim, sao, kẹo, chuông)",
        "description": "Quà vật lý",
        "points": 3055000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Set 6 Lót ly vuông sắc màu Noel",
        "description": "Quà vật lý",
        "points": 3550000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cây thông trang trí (Xanh/đỏ)",
        "description": "Quà vật lý",
        "points": 4342000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Vỏ Gối vuông mix màu Xanh đỏ",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Gối sofa vuông mix màu Xanh đỏ - Có ruột",
        "description": "Quà vật lý",
        "points": 3055000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Gối sao (Xanh/đỏ) - đã nhồi bông",
        "description": "Quà vật lý",
        "points": 4540000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Vỏ Gối tựa sofa ghép vải Noel",
        "description": "Quà vật lý",
        "points": 4045000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Gối tựa sofa ghép vải Noel",
        "description": "Quà vật lý",
        "points": 5035000,
        "type": "Mass",
        "icon": "pillow"
    },
    {
        "name": "Lót bát ăn cỡ nhỏ (Tông màu xanh/đỏ)",
        "description": "Quà vật lý",
        "points": 2065000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lót bát ăn cỡ lớn",
        "description": "Quà vật lý",
        "points": 2411500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lót bát ăn ghép vải Noel",
        "description": "Quà vật lý",
        "points": 4045000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Khăn Trải bàn table runner loại nhỏ (Tông màu xanh/đỏ) 22x160",
        "description": "Quà vật lý",
        "points": 6025000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Khăn Trải bàn table runner loại lớn (Tông màu xanh/đỏ) 30x220",
        "description": "Quà vật lý",
        "points": 7015000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Set 6 Túi đựng dao nĩa tông màu xanh đỏ",
        "description": "Quà vật lý",
        "points": 3550000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Đệm ngồi tông màu xanh đỏ",
        "description": "Quà vật lý",
        "points": 2362000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đặc Sản Sài Gòn - Set Quà - 560g",
        "description": "Quà vật lý",
        "points": 4095000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đặc Sản Đà Lạt - Set Quà - 900g",
        "description": "Quà vật lý",
        "points": 4950000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đặc Sản Miền Tây - Set Quà - 660g",
        "description": "Quà vật lý",
        "points": 3905000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đặc Sản 3 Miền - Set Quà - 670g",
        "description": "Quà vật lý",
        "points": 4475000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bánh Quy Vỏ Cà Phê - Đặc Sản Ngon Lành - Túi zip nhỏ - 250g",
        "description": "Quà vật lý",
        "points": 2480000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Bánh Quy Vỏ Cà Phê - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 4190000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Mứt Bưởi Xí Muội - Đặc Sản Ngon Lành - Túi zip lớn - 400g",
        "description": "Quà vật lý",
        "points": 2100000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Cam Navel Sấy Dẻo - Đặc Sản Ngon Lành - Túi zip lớn - 400g",
        "description": "Quà vật lý",
        "points": 3050000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Chuối Phủ Chocolate - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Đậu Phộng Tỏi Ớt - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 1815000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Hạt Dẻ Cười - Đặc Sản Ngon Lành - Túi zip lớn - 400g",
        "description": "Quà vật lý",
        "points": 3050000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Hạt Điều Gấc Mật Ong - Đặc Sản Ngon Lành - Túi zip nhỏ - 250g",
        "description": "Quà vật lý",
        "points": 2100000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Hạt Điều Gấc Mật Ong - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 3620000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Hạt Macca Lâm Đồng - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Kẹo Dẻo Cà Phê - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 2575000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Kẹo Dẻo Phủ Socola - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 1815000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Khô Bò Miếng - Đặc Sản Ngon Lành - Túi zip nhỏ - 200g",
        "description": "Quà vật lý",
        "points": 2385000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Khô Bò Miếng - Đặc Sản Ngon Lành - Túi zip lớn - 400g",
        "description": "Quà vật lý",
        "points": 4190000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Khô Gà Lá Chanh - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 3240000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Tắc Sấy Dẻo - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 3145000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Trái Cây Cuộn - Đặc Sản Ngon Lành - Túi zip lớn - 500g",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Xoài Sấy Lắc Cay - Đặc Sản Ngon Làn - Túi zip lớn - 400g",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Trà Olong Mộc Châu - Sơn La - Hũ nhựa mỹ thuật - 100g",
        "description": "Quà vật lý",
        "points": 1530000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cà Phê Đặc Sản Túi Lọc Gu Vừa - Lâm Đồng - Túi zip nhỏ - 100g (10 túi lọc)",
        "description": "Quà vật lý",
        "points": 1672500,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Đường Thốt Nốt Truyền Thống - An Giang - Hũ nhựa mỹ thuật - 850g",
        "description": "Quà vật lý",
        "points": 2290000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đường Thốt Nốt Truyền Thống - An Giang - Hũ nhựa mỹ thuật - 450g",
        "description": "Quà vật lý",
        "points": 1720000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Cờ Sư Tử",
        "description": "Quà vật lý",
        "points": 1520500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đố quên được Tết",
        "description": "Quà vật lý",
        "points": 1921000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Love Kit - Ví Tình Yêu",
        "description": "Quà vật lý",
        "points": 18994455,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Quánh vân đá Omi Simple 18cm",
        "description": "Quà vật lý",
        "points": 5971000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi vân đá Omi Simple 20cm",
        "description": "Quà vật lý",
        "points": 6871000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi vân đá Omi Simple 24cm",
        "description": "Quà vật lý",
        "points": 7841000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi vân đá Omi Simple 28cm (thân cao)",
        "description": "Quà vật lý",
        "points": 10460000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi vân đá Omi Simple 24cm (thân thấp)",
        "description": "Quà vật lý",
        "points": 7391000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo vân đá Omi Simple 26cm (chảo xào)",
        "description": "Quà vật lý",
        "points": 4261000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo vân đá Omi Simple 28cm (chảo xào)",
        "description": "Quà vật lý",
        "points": 4711000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo vân đá Omi Simple 20cm (chảo rán)",
        "description": "Quà vật lý",
        "points": 3910000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo vân đá Omi Simple 26cm (chảo rán)",
        "description": "Quà vật lý",
        "points": 4261000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo vân đá Omi Simple 28cm (chảo rán)",
        "description": "Quà vật lý",
        "points": 4711000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Kệ mỹ phẩm Hanami",
        "description": "Quà vật lý",
        "points": 2696500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Kệ mỹ phẩm Hanami (có nắp)",
        "description": "Quà vật lý",
        "points": 3801500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi nấu chậm hiệu Benny BSL-35A",
        "description": "Quà vật lý",
        "points": 8687500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Tai nghe RAIL ANC - Đen",
        "description": "Quà vật lý",
        "points": 31698750,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe DIME 3 - (Đen - Trắng Ngà/ Cam)",
        "description": "Quà vật lý",
        "points": 9605000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Quantum - Hãng phân phối chính thức",
        "description": "Quà vật lý",
        "points": 18713000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Warrior - Hãng phân phối chính thức",
        "description": "Quà vật lý",
        "points": 12353000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Shark - Hãng phân phối chính thức",
        "description": "Quà vật lý",
        "points": 11448000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Phoenix Pro - Hãng phân phối chính thức",
        "description": "Quà vật lý",
        "points": 11448000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Hulk - Hãng phân phối chính thức",
        "description": "Quà vật lý",
        "points": 14173000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Rocket - Hãng phân phối chính thức",
        "description": "Quà vật lý",
        "points": 9080000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồng hồ thông minh FireBoltt Ninja Call Pro Plus - Hãng phân phối chính thức",
        "description": "Quà vật lý",
        "points": 9580000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Tết Hi Pencil size 6",
        "description": "Quà vật lý",
        "points": 2362000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Tết Hi Pencil size 8",
        "description": "Quà vật lý",
        "points": 2362000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Tết Hi Pencil size 10",
        "description": "Quà vật lý",
        "points": 2362000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo Tết Hi Pencil S",
        "description": "Quà vật lý",
        "points": 2362000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ câu cá anh hùng",
        "description": "Quà vật lý",
        "points": 3975000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Điện thoại iPhone 15 256GB",
        "description": "Quà vật lý",
        "points": 263059000,
        "type": "Mass",
        "icon": "📱"
    },
    {
        "name": "Cân sức khỏe thông minh Rapido RSB-06WS",
        "description": "Quà vật lý",
        "points": 15328500,
        "type": "Mass",
        "icon": "🏥"
    },
    {
        "name": "Cân sức khỏe Rapido RSB05 – BS",
        "description": "Quà vật lý",
        "points": 7859000,
        "type": "Mass",
        "icon": "🏥"
    },
    {
        "name": "Máy sấy tóc Rapido RHD – 1400LM",
        "description": "Quà vật lý",
        "points": 10542700,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi chiên không dầu Rapido RAF 7.0M2 (Màu đen)",
        "description": "Quà vật lý",
        "points": 18973400,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chiên không dầu Rapido RAF 7.0M3 (Màu Trắng)",
        "description": "Quà vật lý",
        "points": 18973400,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy làm sữa hạt mini RHB-500DG",
        "description": "Quà vật lý",
        "points": 12343000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay đa năng cầm tay RB-600H",
        "description": "Quà vật lý",
        "points": 7600000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy xay thịt đa năng RMC-300",
        "description": "Quà vật lý",
        "points": 5141000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Bếp hồng ngoại đơn RC2200ES (2200W)",
        "description": "Quà vật lý",
        "points": 10370000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay tỏi ớt đa năng RC-2B (2 lưỡi dao)",
        "description": "Quà vật lý",
        "points": 1165000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy xay tỏi ớt đa năng RC-3B (3 lưỡi dao)",
        "description": "Quà vật lý",
        "points": 1435000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Khay nướng bánh Rapido 20cm Teflon (Màu Đen)",
        "description": "Quà vật lý",
        "points": 2290000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Chảo gang nướng Rapido RG24-RF tròn (Đường kính 24cm)",
        "description": "Quà vật lý",
        "points": 3395000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo gang nướng Rapido RG26-RF tròn (Đường kính 26cm)",
        "description": "Quà vật lý",
        "points": 3917000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy làm sữa hạt Rapido RHB-600D",
        "description": "Quà vật lý",
        "points": 27015300,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bếp từ dương Rapido RI3000KP",
        "description": "Quà vật lý",
        "points": 36422300,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ấm siêu tốc thủy tinh Rapido RK1818",
        "description": "Quà vật lý",
        "points": 4720000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Chảo từ Rapido 30cm đáy chấm RP30-RD2",
        "description": "Quà vật lý",
        "points": 4511000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bộ nồi 3 chiếc Rapido RK182024",
        "description": "Quà vật lý",
        "points": 25403900,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy Vắt Cam Rapido ROJ – 40",
        "description": "Quà vật lý",
        "points": 4000000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi chiên không dầu Rapido RAF6.5D sản xuất tại Việt Nam (Điều khiển điện tử)",
        "description": "Quà vật lý",
        "points": 33547600,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Nồi tiềm Korea King PSC-30GL",
        "description": "Quà vật lý",
        "points": 14298600,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy xay sinh tố Korea King PEB-1800",
        "description": "Quà vật lý",
        "points": 40586300,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Bình đun siêu tốc Midea MK-17SS",
        "description": "Quà vật lý",
        "points": 7395000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay sinh tố Toshiba MX-60T(H)",
        "description": "Quà vật lý",
        "points": 8860000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy vắt cam Locknlock Citrus juicer 220-240V, 50/60Hz, 40W,700ml EJJ231",
        "description": "Quà vật lý",
        "points": 4422000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình Giữ Nhiệt 550ML Locknlock Energetic One Touch LHC3249BLK",
        "description": "Quà vật lý",
        "points": 5068000,
        "type": "Mass",
        "icon": "🥤"
    },
    {
        "name": "Ly nhựa 2 lớp LocknLock kèm ống hút và cọ rửa 750ml HAP507BLK",
        "description": "Quà vật lý",
        "points": 2424500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "CHANCELOR ULTIMATE",
        "description": "Quà vật lý",
        "points": 16624000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "SMELL THE ROSES",
        "description": "Quà vật lý",
        "points": 22545000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "TASTE OF YOU",
        "description": "Quà vật lý",
        "points": 22545000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "APPLE OF MY EYE",
        "description": "Quà vật lý",
        "points": 22545000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "MUSIC TO MY EAR",
        "description": "Quà vật lý",
        "points": 22545000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "MYSTERIOUS TOUCH",
        "description": "Quà vật lý",
        "points": 22545000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "BEYOND STARS",
        "description": "Quà vật lý",
        "points": 14236500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "ROYALTY",
        "description": "Quà vật lý",
        "points": 18438500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "FLUTTER",
        "description": "Quà vật lý",
        "points": 14236500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "DRIVER",
        "description": "Quà vật lý",
        "points": 18438500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "FLEUR DE SOIE",
        "description": "Quà vật lý",
        "points": 15287000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "TENDER KISS",
        "description": "Quà vật lý",
        "points": 14236500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Súng massage Yunmai Meavon Mini 3S MGM241 MGM241",
        "description": "Quà vật lý",
        "points": 14824000,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Đồng hồ đeo tay thông minh Mibro Watch GS Pro XPAW013 XPAW013",
        "description": "Quà vật lý",
        "points": 21525800,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "NỒI CUCKOO MÃ CR-0675F/WHWHVNCV MÀU TRẮNG(Xám) DUNG TÍCH 1.08L",
        "description": "Quà vật lý",
        "points": 20275500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Quạt đứng Toshiba F-LSD30(W)VN",
        "description": "Quà vật lý",
        "points": 30814300,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Quạt đứng Toshiba F-LSD10(W)VN",
        "description": "Quà vật lý",
        "points": 24115300,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ổ Khóa Hafele 3 cái H76XW50XT18 482.01.975",
        "description": "Quà vật lý",
        "points": 7059000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ổ Khóa Hafele 4 cái H76XW50XT18 482.01.976",
        "description": "Quà vật lý",
        "points": 9149000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Quạt tháp Panworld PW-8207",
        "description": "Quà vật lý",
        "points": 17423300,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi cơm điện Hitachi 1.8L RZ-D18XFY",
        "description": "Quà vật lý",
        "points": 30469000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi cơm điện tử Hitachi RZ-D18GFY W",
        "description": "Quà vật lý",
        "points": 28265600,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Quạt đứng Hitachi LF-D6RCWM",
        "description": "Quà vật lý",
        "points": 27170200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bếp điện từ đơn Toshiba IC-20S3PV",
        "description": "Quà vật lý",
        "points": 17989300,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi cơm điện tử Sharp KS-COM18V(W)",
        "description": "Quà vật lý",
        "points": 23739000,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Nồi chiên không dầu Sharp KF-AF55EV-BK",
        "description": "Quà vật lý",
        "points": 24903400,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "COMBO CÓ CHỊ CÓ EM",
        "description": "Quà vật lý",
        "points": 1948000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "COMBO NHỮNG BÍ MẬT DIỆU KÌ CỦA CƠ THỂ",
        "description": "Quà vật lý",
        "points": 2052500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "COMBO TỚ KHỎE MẠNH, TỚ HẠNH PHÚC",
        "description": "Quà vật lý",
        "points": 2518000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "COMBO CHÚNG MÌNH LÀM GÌ ĐỂ…",
        "description": "Quà vật lý",
        "points": 2575000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "COMBO MẠNH MẼ VƯỢT QUA CẢM XÚC TIÊU CỰC",
        "description": "Quà vật lý",
        "points": 2290000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "COMBO TRƯỜNG HỌC KÌ LẠ",
        "description": "Quà vật lý",
        "points": 2717500,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "COMBO KẾT NỐI CHA MẸ VÀ CON YÊU",
        "description": "Quà vật lý",
        "points": 2309000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "COMBO MẸ ƠI, CON ĐÃ LỚN RỒI!",
        "description": "Quà vật lý",
        "points": 2575000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi cơm điện tử Tefal 1.8 lít RK736B68",
        "description": "Quà vật lý",
        "points": 19959500,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Máy ép chậm Tefal ZC420E38",
        "description": "Quà vật lý",
        "points": 48653500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi cơm điện tử Tefal 1.8 lít RK733168",
        "description": "Quà vật lý",
        "points": 17329500,
        "type": "Mass",
        "icon": "💻"
    },
    {
        "name": "Nồi cơm điện cao tần Tefal 1.5 Lít RK762168",
        "description": "Quà vật lý",
        "points": 36489500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi cơm cao tần Tefal 1.8 lít RK818A68",
        "description": "Quà vật lý",
        "points": 34439500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy húi bụi không dây X-pert 6.60 TY6878WO - Đỏ xám",
        "description": "Quà vật lý",
        "points": 66519000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn ủi hơi nước đứng Tefal QT1510E0",
        "description": "Quà vật lý",
        "points": 70884000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nồi Chiên Không Dầu TEFAL EY5058",
        "description": "Quà vật lý",
        "points": 47839500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Máy xay đa năng Tefal BL967B66",
        "description": "Quà vật lý",
        "points": 51474000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Nồi chiên không dầu kết hợp hấp Tefal 3 trong 1 FW201815 6.5 lít",
        "description": "Quà vật lý",
        "points": 74094000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chiên không dầu Tefal 9 trong 1 - 11 lít FW501815",
        "description": "Quà vật lý",
        "points": 72931000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi áp suất điện đa năng Tefal 6 lít CY601868",
        "description": "Quà vật lý",
        "points": 32524000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bàn ủi hơi nước Tefal Easy Steam FV1955E0",
        "description": "Quà vật lý",
        "points": 9491000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Máy xay sinh tố Tefal PerfectMix BL871D31",
        "description": "Quà vật lý",
        "points": 32382000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy hút bụi không dây X-force Flex 9.60 TY2039WO - Tím",
        "description": "Quà vật lý",
        "points": 115436000,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Bàn ủi hơi nước cầm tay Tefal DT2026E1  - Vàng",
        "description": "Quà vật lý",
        "points": 14908500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn ủi hơi nước cầm tay Tefal DT2024E1 Xanh Lơ",
        "description": "Quà vật lý",
        "points": 14908500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn ủi hơi nước cầm tay Tefal DT2022E1 Cam",
        "description": "Quà vật lý",
        "points": 14908500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn ủi hơi nước cầm tay Tefal DT2020E1 Xanh Mallard",
        "description": "Quà vật lý",
        "points": 14908500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 3 nồi Tefal Duetto Plus(Quánh 16cm - 1.4L, Nồi 20cm - 2.8L, Nồi 24cm - 4.9L) Tefal G719S674",
        "description": "Quà vật lý",
        "points": 29495500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bộ nồi inox Tefal Primary 16/20/24cm - E3086S74",
        "description": "Quà vật lý",
        "points": 20996500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo chiên chống dính đáy từ Tefal Ultimate 24cm -  G2680472",
        "description": "Quà vật lý",
        "points": 13667500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo chiên sâu lồng chống dính đáy từ Tefal Unlimited 28cm G2551902",
        "description": "Quà vật lý",
        "points": 18086500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo chiên chống dính đáy từ Tefal Unlimited 28cm G2550602",
        "description": "Quà vật lý",
        "points": 16937500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Chảo nồi có nắp đa năng 2 trong 1 - 22cm, vanilla (vàng nhạt) - G1802524",
        "description": "Quà vật lý",
        "points": 7030500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Hộp 12 chiếc bút gel xóa được mực tím EP01 2751T",
        "description": "Quà vật lý",
        "points": 1526200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hộp 12 chiếc bút gel xóa được mực xanh EP01 2751X",
        "description": "Quà vật lý",
        "points": 1526200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lốc 10 quyển vở 4 ô ly 48 trang School Bạn Nhỏ Hồng Hà 0509",
        "description": "Quà vật lý",
        "points": 1792485,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lốc 10 quyển vở 4 ô ly 48 trang School Trạng Nguyên 0555",
        "description": "Quà vật lý",
        "points": 1745935,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lốc 5 quyển vở 4 ô ly 120 trang School Điểm A Hồng Hà 0593",
        "description": "Quà vật lý",
        "points": 1558500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lốc 5 quyển vở 4 ô ly 200 trang School Good Time Hồng Hà 0588",
        "description": "Quà vật lý",
        "points": 17226125,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lốc 5 quyển vở kẻ ngang 200 trang Study 3D view Hồng Hà 1449",
        "description": "Quà vật lý",
        "points": 17319225,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trọn Bộ sổ tay Trạng Nhí Hồng Hà - Kỹ năng sống (5 tập) - 3000",
        "description": "Quà vật lý",
        "points": 1554700,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo mầm non Hồng Hà Oringa KIDS01 - 3712",
        "description": "Quà vật lý",
        "points": 2090500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo mầm non Hồng Hà DC KIDS02 - 3713",
        "description": "Quà vật lý",
        "points": 2090500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo mầm non Hồng Hà DC KIDS03 - 3714",
        "description": "Quà vật lý",
        "points": 2945500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Balo học sinh chống gù Hồng Hà DC HS01 - 3715",
        "description": "Quà vật lý",
        "points": 5320500,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Gỗ nam châm sáng tạo I Bộ Xe Biến Hình\n(Set cơ bản - Phiên bản Màu hoạt bát)",
        "description": "Quà vật lý",
        "points": 4332500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Gỗ nam châm sáng tạo I Bộ Thú Biến Hình\n(Set mở rộng - Phiên bản Màu hoạt bát)",
        "description": "Quà vật lý",
        "points": 3762500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Gỗ nam châm sáng tạo I Bộ Xe Biến Hình\n(Set cơ bản - Phiên bản Màu Mộc Mạc)",
        "description": "Quà vật lý",
        "points": 4332500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Gỗ nam châm sáng tạo I Bộ Thú Biến Hình\n(Set mở rộng - Phiên bản Màu Mộc Mạc)",
        "description": "Quà vật lý",
        "points": 3762500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồ chơi trí tuệ I Dời Tháp Cầu Vòng",
        "description": "Quà vật lý",
        "points": 3382500,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi trí tuệ I Khối Vuông Xếp Hình Tetris 3D",
        "description": "Quà vật lý",
        "points": 1767500,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi trí tuệ I Khóa Gỗ Bí Ẩn",
        "description": "Quà vật lý",
        "points": 1767500,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi trí tuệ I Xỏ Dây Thông Minh",
        "description": "Quà vật lý",
        "points": 1767500,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi Tung Hứng Kendama Truyền Thống Nhật Bản\n(Lựa chọn: Phiên bản Gỗ Mộc / Phiên bản Màu ngẫu nhiên)",
        "description": "Quà vật lý",
        "points": 3316000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi kỹ năng STEM I Bé Làm Kỹ Sư Lắp Ráp Xe Ôtô",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ Chơi Xe Tải Mini Chở Khối Gỗ\n(Lựa chọn màu: Trắng / Xanh lá/ Đỏ/Vàng/ Xanh Dương)",
        "description": "Quà vật lý",
        "points": 1482500,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Xe Lửa Gỗ Lắp Ráp \n(Size Đại)",
        "description": "Quà vật lý",
        "points": 5814500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Giáo Cụ Gỗ Cao Cấp I Bé Học Chữ In Hoa ABC",
        "description": "Quà vật lý",
        "points": 3819500,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Giáo Cụ Gỗ Cao Cấp I Bé Học Chữ in thường abc",
        "description": "Quà vật lý",
        "points": 3344500,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Giáo Cụ Gỗ Cao Cấp I Bé Học Đếm Số 123",
        "description": "Quà vật lý",
        "points": 2394500,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Bộ ghép hình gỗ mộc mạc I Bé Yêu Động Vật\n(Lựa chọn mẫu: Gấu Nâu / Tê Giác)",
        "description": "Quà vật lý",
        "points": 2337500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đồ chơi Máy Pha Cafe đồ hàng",
        "description": "Quà vật lý",
        "points": 3724500,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Nồi Áp suất cơ 6L Smartchocie  (Mầu Đồng &Xanh)",
        "description": "Quà vật lý",
        "points": 15464840,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi Áp suất cơ Smartchoice - Mầu Đồng",
        "description": "Quà vật lý",
        "points": 14816800,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chiên không dầu Smartchoice 12L",
        "description": "Quà vật lý",
        "points": 19980800,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi chiên không dầu Smartchoice 16L",
        "description": "Quà vật lý",
        "points": 24678000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi cơm điện Smartchoice 1,2L(5 mầu: Xám, Đen. Trắng sữa, Xanh Lá, Xanh Dương)",
        "description": "Quà vật lý",
        "points": 8905000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi cơm điện Smartchoice nắp rời 1.8L",
        "description": "Quà vật lý",
        "points": 7025000,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi cơm điện Smartchoice 1.8L(2 mầu: Đồng & Đen xanh)",
        "description": "Quà vật lý",
        "points": 10340500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Nồi cơm điện Smartchocie 1L (2 mầu - Mầu hồng đen & Mầu Xám đen)",
        "description": "Quà vật lý",
        "points": 9162500,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Ép chậm Princess - Hà Lan",
        "description": "Quà vật lý",
        "points": 31925600,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Ấm siêu tốc Smartchoice cao cấp Strik UK - K002",
        "description": "Quà vật lý",
        "points": 7642500,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Ấm siêu tốc Smartchoice cao cấp Strik UK - K003",
        "description": "Quà vật lý",
        "points": 7210000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Ấm siêu tốc Ủ ấm Smartchoice",
        "description": "Quà vật lý",
        "points": 5970000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Ấm siêu tốc 2 lớp Smartchocie- (2 mầu Xanh & Vàng đồng)",
        "description": "Quà vật lý",
        "points": 5495000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Ấm siêu tốc Thủy tinh - Mầu Trắng",
        "description": "Quà vật lý",
        "points": 5785000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "Bộ nồi 4 inox 3 lớp liền khối",
        "description": "Quà vật lý",
        "points": 21321200,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Bộ nồi 3 inox 3 lớp liền khối",
        "description": "Quà vật lý",
        "points": 14623600,
        "type": "Mass",
        "icon": "🍳"
    },
    {
        "name": "Ép chậm Smartchoice",
        "description": "Quà vật lý",
        "points": 22167800,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy làm sữa hạt Smartchoice",
        "description": "Quà vật lý",
        "points": 13555920,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy vắt cam Smartchoice",
        "description": "Quà vật lý",
        "points": 4307500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy đánh trứng Smartchoice",
        "description": "Quà vật lý",
        "points": 6777500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn là hơi nước Smartchocie",
        "description": "Quà vật lý",
        "points": 10032500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay thịt Smartchoice",
        "description": "Quà vật lý",
        "points": 6755000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Bếp từ cảm ứng Smartchoice",
        "description": "Quà vật lý",
        "points": 11512820,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy Hút bụi cầm tay Smartchoice",
        "description": "Quà vật lý",
        "points": 22511900,
        "type": "Mass",
        "icon": " vacuum "
    },
    {
        "name": "Máy Sấy tóc Smartchoice MS002",
        "description": "Quà vật lý",
        "points": 5320000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình Ủ cháo cao cấp 1050ml ( Đen, Trắng & Đỏ)",
        "description": "Quà vật lý",
        "points": 4070000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ Dụng cụ nhà bếp 6 món ( Có giá đỡ)",
        "description": "Quà vật lý",
        "points": 5757500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Quạt phun sương để bàn Smartchoice (2 mầu: Trắng & Đen)",
        "description": "Quà vật lý",
        "points": 4237500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy đánh bọt Cafe cầm tay Smartchoice",
        "description": "Quà vật lý",
        "points": 3310000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Máy xay đa năng kéo tay Smartchoice",
        "description": "Quà vật lý",
        "points": 3310000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Máy xay đa năng Sạc Pin Smartchoice",
        "description": "Quà vật lý",
        "points": 4170000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Hộp Gia vị vuông Smartchoice",
        "description": "Quà vật lý",
        "points": 3652500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hộp gia vị tròn Smartchoice",
        "description": "Quà vật lý",
        "points": 3572500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Túi sưởi Smartchoice (3 mầu: Hồng, Xám, Đen Xám)",
        "description": "Quà vật lý",
        "points": 4095000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Shakeat Dog - Hạt bổ sung dinh dưỡng vị ngựa/ức gà/vịt Lon 185g",
        "description": "Quà vật lý",
        "points": 1730000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Shakeat Dog - Hạt bổ sung dinh dưỡng vị ngựa/ức gà/vịt 1,2kg (Hộp 15 gói 80g)",
        "description": "Quà vật lý",
        "points": 5995000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Shakeat Cat - Hạt bổ sung dinh dưỡng vị cá minh thái/ cừu/ gan gà/ vịt Lon 185g",
        "description": "Quà vật lý",
        "points": 1780000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Shakeat Cat - Hạt bổ sung dinh dưỡng vị cá minh thái/ cừu/ gan gà/ vịt 1,2kg (Hộp 15 gói 80g)",
        "description": "Quà vật lý",
        "points": 6375000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Catsrang - Thức ăn hạt cho mèo mọi lứa tuổi 2kg",
        "description": "Quà vật lý",
        "points": 3780000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Today's dinner - Hạt thức ăn cân bằng dinh dưỡng cho mèo mọi lứa tuổi 1kg",
        "description": "Quà vật lý",
        "points": 1640000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Today`s dinner - Thức ăn hạt cho chó trưởng thành 1kg",
        "description": "Quà vật lý",
        "points": 1580000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trà xanh Sencha special 150gr",
        "description": "Quà vật lý",
        "points": 1767500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trà xanh matcha premium 250gr",
        "description": "Quà vật lý",
        "points": 3667500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trà xanh matcha premium 100gr",
        "description": "Quà vật lý",
        "points": 1957500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo 2 hộp trà túi lọc Sencha Special và Komachi pha lạnh",
        "description": "Quà vật lý",
        "points": 1910000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Combo 2 hộp trà túi lọc Sencha Special và Houjicha genmai",
        "description": "Quà vật lý",
        "points": 1910000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Combo 2 hộp trà túi lọc Sencha special và trà túi lọc Houjicha special",
        "description": "Quà vật lý",
        "points": 1815000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Combo 2 hộp trà túi lọc Houjicha special và trà túi lọc Komachi pha lạnh",
        "description": "Quà vật lý",
        "points": 1910000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Combo 2 hộp trà houjicha special và trà túi lọc Sencha Genmai",
        "description": "Quà vật lý",
        "points": 1910000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Combo 2 hộp trà houjicha special và trà túi lọc Houjicha Genmai",
        "description": "Quà vật lý",
        "points": 1910000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Bánh Ép Huế Giòn Rụm Vị Tép - Đặc Sản Ngon Lành - Combo 10 gói (50g x 10)",
        "description": "Quà vật lý",
        "points": 1292500,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Bánh Ép Huế Giòn Rụm Vị BBQ - Đặc Sản Ngon Lành - Combo 10 gói (50g x 10)",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Mật Ong Nguyên Chất Hoa Cà Phê - Chai 1000ml (Chai)",
        "description": "Quà vật lý",
        "points": 2100000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Xoài Sấy Dẻo Ít Đường - FoodMap x Vinaxo - 500g",
        "description": "Quà vật lý",
        "points": 2765000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Thanh Long Đỏ Sấy Dẻo - FoodMap x Vinaxo - 500g",
        "description": "Quà vật lý",
        "points": 3905000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mít Sấy Dẻo Ít Đường - FoodMap x Vinaxo - 500g",
        "description": "Quà vật lý",
        "points": 3240000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chanh Dây Sấy Dẻo - FoodMap x Vinaxo - 500g",
        "description": "Quà vật lý",
        "points": 3050000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trái Cây Thập Cẩm Sấy Dẻo Ít Đường - FoodMap x Vinaxo - Hũ 500g",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mít Sấy Giòn - FoodMap x Vinaxo - 300g",
        "description": "Quà vật lý",
        "points": 2290000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xoài Sấy Giòn - FoodMap x Vinaxo - 300g",
        "description": "Quà vật lý",
        "points": 2290000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trái Cây Thập Cẩm Sấy Giòn - FoodMap x Vinaxo - 300g",
        "description": "Quà vật lý",
        "points": 1720000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trái Cây Và Rau Củ Thập Cẩm Sấy Giòn - FoodMap x Vinaxo - 300g",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Set Quà Truyền Thống",
        "description": "Quà vật lý",
        "points": 4095000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Set Quà Đặc Sản Ba Miền 1",
        "description": "Quà vật lý",
        "points": 4285000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo Ăn Vặt Ngon Lành 06 - Team sấy dẻo",
        "description": "Quà vật lý",
        "points": 2575000,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "Combo Ăn Vặt Ngon Lành 03 ( 2 Sấy Dẻo + 2 Sấy Giòn )",
        "description": "Quà vật lý",
        "points": 2290000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "SECRET ROSE",
        "description": "Quà vật lý",
        "points": 14236500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "OMAN JOURNEY",
        "description": "Quà vật lý",
        "points": 14236500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "TOBACCO CLUB",
        "description": "Quà vật lý",
        "points": 15287000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "MYSTIC BLUE",
        "description": "Quà vật lý",
        "points": 15287000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "ROUGE AVENUE",
        "description": "Quà vật lý",
        "points": 14236500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "COMBO SÁCH PHÁT TRIỂN TRÍ NÃO SỚM CHO TRẺ TỪ 0-2 TUỔI",
        "description": "Quà vật lý",
        "points": 3690000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH THỬ THÁCH IQ, NÂNG CAO TRÍ TUỆ",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH LITTE SCIENTIST - BÉ KHÁM PHÁ KHOA HỌC",
        "description": "Quà vật lý",
        "points": 2062000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "COMBO SÁCH TUYỆT CHIÊU \"CAI NGHIỆN\" THIẾT BỊ CÔNG NGHỆ",
        "description": "Quà vật lý",
        "points": 1330500,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH VUI HỌC CÙNG SƯ TỬ",
        "description": "Quà vật lý",
        "points": 1264000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH NHỮNG CÂU CHUYỆN TRUYỀN CẢM HỨNG",
        "description": "Quà vật lý",
        "points": 2290000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH CÔ BÉ BỌ RÙA",
        "description": "Quà vật lý",
        "points": 2461000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH STEAM STORIES - KỸ NĂNG TỰ GIẢI QUYẾT VẤN ĐỀ",
        "description": "Quà vật lý",
        "points": 1767500,
        "type": "Mass",
        "icon": "☕"
    },
    {
        "name": "COMBO SÁCH CÙNG GẤU KHÁM PHÁ - THE BEAR BOOKS",
        "description": "Quà vật lý",
        "points": 1720000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH THE SWEET BOOKS - BỘ SÁCH NGỌT NGÀO",
        "description": "Quà vật lý",
        "points": 2290000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH TAY XINH VẼ HÌNH LUNG LINH",
        "description": "Quà vật lý",
        "points": 1520500,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH SIÊU NHÍ \"BIẾT TUỐT\"",
        "description": "Quà vật lý",
        "points": 1340000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH TRÁI ĐẤT XINH ĐẸP CÓ GÌ?",
        "description": "Quà vật lý",
        "points": 1891000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO SÁCH NHÀ LÃNH ĐẠO NHÍ",
        "description": "Quà vật lý",
        "points": 1682000,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "COMBO NHỮNG CÂU CHUYỆN ẤM ÁP VỀ TÌNH BẠN",
        "description": "Quà vật lý",
        "points": 1435000,
        "type": "Mass",
        "icon": " Kettle "
    },
    {
        "name": "COMBO BÉ TỰ CHƠI, TỰ HỌC",
        "description": "Quà vật lý",
        "points": 2062000,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Balo Xiaomi Classic Business Backpack 2 JDSW02RM-Gray",
        "description": "Quà vật lý",
        "points": 5149500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Máy xay sinh tố cầm tay Xiaomi Mijia 300ml MJZZB01PL",
        "description": "Quà vật lý",
        "points": 5805000,
        "type": "Mass",
        "icon": " blender "
    },
    {
        "name": "Loa Bluetooth Xiaomi Mi Portable Speaker 16W",
        "description": "Quà vật lý",
        "points": 8075500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn ủi hơi nước Xiaomi Zanjia GT-306LW màu trắng",
        "description": "Quà vật lý",
        "points": 4915500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Quạt để bàn mini MUMUJI F5 Plus Fan Red DF-1103R",
        "description": "Quà vật lý",
        "points": 7230000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bánh Quy Vỏ Cà Phê - Lâm Đồng",
        "description": "Quà vật lý",
        "points": 4190000,
        "type": "Mass",
        "icon": "🎂"
    },
    {
        "name": "Mứt Bưởi Xí Muội - Vĩnh Long",
        "description": "Quà vật lý",
        "points": 2100000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chuối Phủ Socola - Lâm Đồng",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đậu Phộng Tỏi Ớt - Bình Thuận",
        "description": "Quà vật lý",
        "points": 1815000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hạt Dẻ Cười - Đặc Sản Ngon Lành",
        "description": "Quà vật lý",
        "points": 3050000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hạt Điều Gấc Mật Ong - Bình Phước",
        "description": "Quà vật lý",
        "points": 3620000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hạt Macca - Đắc Nông",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Kẹo Dẻo Cà Phê - Lâm Đồng",
        "description": "Quà vật lý",
        "points": 2575000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Kẹo Dẻo Phủ Socola - Lâm Đồng",
        "description": "Quà vật lý",
        "points": 1815000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Khô Bò Miếng - Sài Gòn",
        "description": "Quà vật lý",
        "points": 4190000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Khô Gà Lá Chanh - Sài Gòn",
        "description": "Quà vật lý",
        "points": 3240000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tắc Sấy Dẻo - Đồng Tháp",
        "description": "Quà vật lý",
        "points": 3145000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trái Cây Cuộn - Đồng Tháp",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xoài Sấy Lắc Cay - Tiền Giang",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trà Olong Mộc Châu - Sơn La",
        "description": "Quà vật lý",
        "points": 1530000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cà Phê Đặc Sản Túi Lọc Gu Vừa - Lâm Đồng",
        "description": "Quà vật lý",
        "points": 1672500,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Đường Thốt Nốt Truyền Thống - An Giang - Dòng cao cấp",
        "description": "Quà vật lý",
        "points": 2290000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đêm ngồi di động cao cấp Bullsone (kích thước 420 x 355 x 20mm)",
        "description": "Quà vật lý",
        "points": 24774000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nệm lưng Bananceoan lumbar cushion - cao cấp Bullsone",
        "description": "Quà vật lý",
        "points": 32540500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lót ghế cân bằng Bullsone size L (48 x 46.5 x 3.2 cm) - Xám",
        "description": "Quà vật lý",
        "points": 39551900,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lót ghế cân bằng Bullsone size M (43 x 41.5 x 2.5 cm) - Đỏ/Xanh/Xám/Cam",
        "description": "Quà vật lý",
        "points": 32601900,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Vali du lịch xếp gọn tiết kiệm không gian Kachi MK355 size 20\" với 4 màu",
        "description": "Quà vật lý",
        "points": 17945900,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Vali du lịch xếp gọn tiết kiệm không gian Kachi MK355 size 24\" với 4 màu",
        "description": "Quà vật lý",
        "points": 18901940,
        "type": "Mass",
        "icon": "✈️"
    },
    {
        "name": "Robot hút bụi thông minh ECOVACS Y1 PRO",
        "description": "Quà vật lý",
        "points": 85675000,
        "type": "Mass",
        "icon": "🤖"
    },
    {
        "name": "Ép chậm Mini Smartchoice",
        "description": "Quà vật lý",
        "points": 8820000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xay sinh tố Smartchoice-ST002",
        "description": "Quà vật lý",
        "points": 6455000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Lẩu Mini Smartchoice\n(3 mầu: Tím, Xanh, Trắng)",
        "description": "Quà vật lý",
        "points": 5305000,
        "type": "Mass",
        "icon": "🍲"
    },
    {
        "name": "Áo Polo Nam Thể Thao Promax-S1",
        "description": "Quà vật lý",
        "points": 2850500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Áo thun nam Cotton Compact\nPremium",
        "description": "Quà vật lý",
        "points": 3040500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Combo 3 Tất Nam Cổ Trung",
        "description": "Quà vật lý",
        "points": 2375500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Khăn Tập Gym\n100% Cotton",
        "description": "Quà vật lý",
        "points": 1235500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Mũ Lưỡi Trai Cotton in Logo",
        "description": "Quà vật lý",
        "points": 2280500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tất Nam Cổ Trung Tập Gym Essentials",
        "description": "Quà vật lý",
        "points": 1235500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Gậy chà lưng xơ mướp Ecolife",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dép xơ mướp massage Ecolife",
        "description": "Quà vật lý",
        "points": 2242500,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Xơ mướp rửa chén Ecolife",
        "description": "Quà vật lý",
        "points": 1007500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bông tắm xơ mướp tròn Ecolife",
        "description": "Quà vật lý",
        "points": 950500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bao tay tắm xơ mướp Ecolife",
        "description": "Quà vật lý",
        "points": 1235500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xơ mướp rửa mặt Ecolife",
        "description": "Quà vật lý",
        "points": 1007500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ ống hút tre túi lớn Ecolife",
        "description": "Quà vật lý",
        "points": 1387500,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Đồ chơi thú cưng - Xơ mướp hình xương Ecolife",
        "description": "Quà vật lý",
        "points": 1007500,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Đồ chơi thú cưng - Xơ mướp hình cá Ecolife",
        "description": "Quà vật lý",
        "points": 1007500,
        "type": "Mass",
        "icon": "🧸"
    },
    {
        "name": "Tinh dầu hoa hồng Ecolife",
        "description": "Quà vật lý",
        "points": 2309000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Tinh dầu oải hương Ecolife",
        "description": "Quà vật lý",
        "points": 2309000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tinh dầu chanh Ecolife",
        "description": "Quà vật lý",
        "points": 1995500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tinh dầu ngọc lan tây Ecolife",
        "description": "Quà vật lý",
        "points": 2309000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tinh dầu cam Ecolife",
        "description": "Quà vật lý",
        "points": 1577500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tinh dầu sả chanh Ecolife",
        "description": "Quà vật lý",
        "points": 1577500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tinh dầu hương thảo Ecolife",
        "description": "Quà vật lý",
        "points": 1995500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Muối massage sả chanh chai 200g Ecolife",
        "description": "Quà vật lý",
        "points": 2062000,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Muối massage ngọc lan chai 200g Ecolife",
        "description": "Quà vật lý",
        "points": 2062000,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Muối massage oải hương chai 200g Ecolife",
        "description": "Quà vật lý",
        "points": 2062000,
        "type": "Mass",
        "icon": "💆‍♀️"
    },
    {
        "name": "Muối tắm sả chanh túi giấy 100g Ecolife",
        "description": "Quà vật lý",
        "points": 1435000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Muối tắm hoa hồng túi giấy 100g Ecolife",
        "description": "Quà vật lý",
        "points": 1435000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Muối tắm ngọc lan túi giấy 100g Ecolife",
        "description": "Quà vật lý",
        "points": 1435000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Kén tằm chăm sóc da - Hộp nhỏ Ecolife",
        "description": "Quà vật lý",
        "points": 1482500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Kén tằm chăm sóc da - Hộp lớn Ecolife",
        "description": "Quà vật lý",
        "points": 1767500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xà phòng xơ mướp oải hương Ecolife",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xà phòng xơ mướp trà xanh Ecolife",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xà phòng xơ mướp hoa hồng Ecolife",
        "description": "Quà vật lý",
        "points": 2005000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Đá thơm treo xe Cameo hình Cô gái và tinh dầu Ecolife",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đá thơm treo xe hình Phật và tinh dầu Ecolife",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đá thơm treo xe hình Thánh Giá và tinh dầu Ecolife",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đá thơm treo xe hoa khô tím và tinh dầu Lavender",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Đá thơm treo xe hoa khô xanh và tinh dầu Lemongrass",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Đá thơm treo xe hoa khô đỏ và tinh dầu Rose",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nến thơm lọ thủy tinh sả chanh Ecolife",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nến thơm lọ thủy tinh oải hương Ecolife",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Nến thơm lọ thủy tinh hoa hồng Ecolife",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "💐"
    },
    {
        "name": "Nến thơm lọ thủy tinh ngọc lan Ecolife",
        "description": "Quà vật lý",
        "points": 2955000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xịt  thơm chống muỗi 50ml Ecolife",
        "description": "Quà vật lý",
        "points": 1435000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xịt thơm chống muỗi 100ml Ecolife",
        "description": "Quà vật lý",
        "points": 1720000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Hộp quà tặng sinh nhật Ecolife",
        "description": "Quà vật lý",
        "points": 5377500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN HiTune H5 True Wireless Earbuds",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN HiTune T6 Hybrid Active Noise-Cancelling Earbuds",
        "description": "Quà vật lý",
        "points": 109018368,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN In-Ear Earphones with Lightning Connector",
        "description": "Quà vật lý",
        "points": 6479500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN In-Ear Earphones with 3.5mm Plug",
        "description": "Quà vật lý",
        "points": 2926500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Ergonomic Wireless Mouse",
        "description": "Quà vật lý",
        "points": 2670000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Ergonomic 2.4G Wireless Mouse (Blue)",
        "description": "Quà vật lý",
        "points": 2670000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Ultra Slim Wireless Keyboard",
        "description": "Quà vật lý",
        "points": 7990000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN 2.4 GHz Wireless Keyboard (Black)",
        "description": "Quà vật lý",
        "points": 4285000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Nexode mini 20W Charger EU",
        "description": "Quà vật lý",
        "points": 3420500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN USB-C GaN Fast Charger 30W EU (Space Gray)",
        "description": "Quà vật lý",
        "points": 3990500,
        "type": "Mass",
        "icon": "🧖‍♀️"
    },
    {
        "name": "UGREEN Nexode 100W 4-Port PD GaN Fast Charger EU (White)",
        "description": "Quà vật lý",
        "points": 130144312,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Fast Charging Power Adapter with QC3.0 US (Black)",
        "description": "Quà vật lý",
        "points": 5235000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Mini Foldable Fast Charger 20W US",
        "description": "Quà vật lý",
        "points": 3050000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN USB-C Fast Charger 20W CN (LuckyPear)",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN USB-C Fast Charger 20W (Light Pink)",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN USB-C Fast Charger 20W (Light Green)",
        "description": "Quà vật lý",
        "points": 3335000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Car Charger Set",
        "description": "Quà vật lý",
        "points": 3905000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Wireless Charging Pad ( Black )",
        "description": "Quà vật lý",
        "points": 4380000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN 30W DigiNest Life (2A1C)",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Foldable Holder for Laptop(Height adjustment)",
        "description": "Quà vật lý",
        "points": 5235000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Selfie Stick Tripod with Bluetooth Remote",
        "description": "Quà vật lý",
        "points": 3050000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Tripod Selfie Stick",
        "description": "Quà vật lý",
        "points": 4570000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Smart Stylus Pen for iPad",
        "description": "Quà vật lý",
        "points": 7781000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Laptop Bag 14 to 14.9-inch (Gray)",
        "description": "Quà vật lý",
        "points": 2670000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Laptop Bag 15″-16″ (Black)",
        "description": "Quà vật lý",
        "points": 3240000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN Laptop Backpack B02 Dark Grey (Up to 15.6'')",
        "description": "Quà vật lý",
        "points": 7135000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "UGREEN HiTune Max5 Hybrid Active Noise-Cancelling Headphones White",
        "description": "Quà vật lý",
        "points": 12395532,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trạm điện di động - PISEN PowerWild 600W",
        "description": "Quà vật lý",
        "points": 140140000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sạc dự phòng PISEN QUICK - Power Tiny 10000mAh",
        "description": "Quà vật lý",
        "points": 6812000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sạc dự phòng PISEN QUICK - POWERLink 22.5W 10000mAh (Lightning & Type-C)",
        "description": "Quà vật lý",
        "points": 9025500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sạc dự phòng PISEN QUICK High Power Box 10000mAh 22.5W- Kèm cáp",
        "description": "Quà vật lý",
        "points": 8142000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sạc dự phòng PISEN PRO Super High Power Box 87W GaNUltra 10000mAh - Tặng kèm dây Type C 100W",
        "description": "Quà vật lý",
        "points": 12885900,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Củ sạc PISEN QUICK - Mr White USB-C 20W (EU)",
        "description": "Quà vật lý",
        "points": 4057000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Củ sạc PISEN QUICK 30W 1C1A",
        "description": "Quà vật lý",
        "points": 5007000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ sạc PISEN QUICK- Mr White Tiny USB-C 20W (Lightning) CL1000",
        "description": "Quà vật lý",
        "points": 5672000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ sạc PISEN QUICK- Mr White Tiny USB-C 30W CC1000 Anti-break",
        "description": "Quà vật lý",
        "points": 6242000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cáp tự ngắt PISEN QUICK - Fox interlligent PowerOff Lightning USB-C (C-L) 1.2m - Global",
        "description": "Quà vật lý",
        "points": 4912000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cáp tự ngắt PISEN QUICK-Fox interlligent PowerOff USB-C PD 100W 1.5m, fully compatible - Global",
        "description": "Quà vật lý",
        "points": 4342000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Sạc nhanh để bàn không dây đa năng PISEN PRO - Wireless 3-in-1 Night Light",
        "description": "Quà vật lý",
        "points": 10042000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ sạc nhanh PISEN PRO -GaN 65W 2C1A CC1200 - Tặng kèm dây Type C 100W",
        "description": "Quà vật lý",
        "points": 7980500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ sạc nhanh PISEN PRO Mecha -GaN 65W 2C1A CC1200 - Tặng kèm dây Type C 100W",
        "description": "Quà vật lý",
        "points": 7980500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ sạc nhanh PISEN PRO - Mecha GaNUltra 70W 2C1A - CC1200 - Tặng kèm dây Type C 100W",
        "description": "Quà vật lý",
        "points": 9025500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Trạm sạc để bàn đa năng 4 trong 1 - PISEN PRO Desktop MagStation KF25 - Black Warrior",
        "description": "Quà vật lý",
        "points": 16461800,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Gaming ZIDLI Study SH1 (Sound 7.1 ,USB,ENC, Mic On/Off,.. )",
        "description": "Quà vật lý",
        "points": 6042500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Gaming ZIDLI SH320V - Pink (Sound 7.1 , RGB LED, USB.. )",
        "description": "Quà vật lý",
        "points": 6080500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chuột không dây Newmen F900S Dual mode",
        "description": "Quà vật lý",
        "points": 6185000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chuột không dây Gaming Newmen E500 Pro",
        "description": "Quà vật lý",
        "points": 5691000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chuột không dây Newmen F1000 - Dualmode – Công thái học mới",
        "description": "Quà vật lý",
        "points": 6042500,
        "type": "Mass",
        "icon": "🎓"
    },
    {
        "name": "Chuột không dây Gaming Newmen Pro WGX6 - Dual mode",
        "description": "Quà vật lý",
        "points": 8085000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chuột Game Newmen StarKey - Mở ra kỷ nguyên mới của chuột E-Sport",
        "description": "Quà vật lý",
        "points": 5900000,
        "type": "Mass",
        "icon": "🎮"
    },
    {
        "name": "Chuột Game Newmen GX9 Pro – Maxpay",
        "description": "Quà vật lý",
        "points": 7800000,
        "type": "Mass",
        "icon": "🎮"
    },
    {
        "name": "Chuột máy tính có dây Authentic Gaming  Madcatz  M.O.J.O M1, Đen",
        "description": "Quà vật lý",
        "points": 15796300,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chuột máy tính có dây Authentic Gaming Madcatz R.A.T 4+ , màu đen",
        "description": "Quà vật lý",
        "points": 18772500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chuột máy tính không dây Authentic Gaming  Madcatz  R.A.T DWS, Đen",
        "description": "Quà vật lý",
        "points": 34571200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Chuột máy tính không dây Authentic Gaming Madcatz R.A.T AIR, Đen",
        "description": "Quà vật lý",
        "points": 57934200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn phím máy tính có dây Authentic Gaming  Madcatz  S.T.R.I.K.E. 13, Đen",
        "description": "Quà vật lý",
        "points": 35911700,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ bàn phím chuột không dây Newmen D928",
        "description": "Quà vật lý",
        "points": 4665000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn phím cơ không dây Newmen GM610 Global - Dual mode",
        "description": "Quà vật lý",
        "points": 12989500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn phím cơ không dây Newmen GM610DY No-Box - Dual mode",
        "description": "Quà vật lý",
        "points": 15709500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn phím cơ không dây Newmen GM610 Pro - Long Hổ Tranh Hùng - Dual mode",
        "description": "Quà vật lý",
        "points": 13664500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn phím cơ không dây Newmen GM680 Jungle - Dual mode",
        "description": "Quà vật lý",
        "points": 17805000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn phím cơ không dây Newmen GM680 – Dual mode, G-Pro",
        "description": "Quà vật lý",
        "points": 17470500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn phím cơ không dây Newmen GM840 – Dual mode, G-Pro",
        "description": "Quà vật lý",
        "points": 19101000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn phím cơ không dây Newmen GM840 Pro Dual mode G-Pro (Tiên Hạc -Trăng & Mây)",
        "description": "Quà vật lý",
        "points": 23351500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bàn phím cơ không dây Newmen GM1000 Dual mode , KailhBox ( (Tiên Hạc- Trăng & Mây )",
        "description": "Quà vật lý",
        "points": 25368000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Túi đựng phụ kiện Baseus EasyJourney Series Storage Bag",
        "description": "Quà vật lý",
        "points": 1995500,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Đế tản nhiệt Baseus Papery",
        "description": "Quà vật lý",
        "points": 2660500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Đèn đọc sách nhỏ gọn Baseus Comfort Reading Mini Clip Lamp Dark",
        "description": "Quà vật lý",
        "points": 2850500,
        "type": "Mass",
        "icon": "📚"
    },
    {
        "name": "Cáp sạc đa năng 3 đầu Baseus StarSpeed 1-for-3 Fast Charging Data Cable USB to M+L+C 3.5A 1.2m",
        "description": "Quà vật lý",
        "points": 1995500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cáp Sạc Dây Rút Thế Hệ Mới Baseus Bright Mirror 2 Series Retractable 3-in-1",
        "description": "Quà vật lý",
        "points": 2755500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Cáp sạc dây rút 3 đầu Baseus Leo",
        "description": "Quà vật lý",
        "points": 2660500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xịt Dưỡng Da Đa Năng Caudalie Beauty Elixir 30ml",
        "description": "Quà vật lý",
        "points": 5235000,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Xịt Dưỡng Da Đa Năng Caudalie Beauty Elixir 100ml",
        "description": "Quà vật lý",
        "points": 13412400,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dolce&Gabbana Light Blue Summer Vibes EDT 50ml",
        "description": "Quà vật lý",
        "points": 26928200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Dolce&Gabbana Light Blue Summer Vibes Pour Homme EDT 75ml",
        "description": "Quà vật lý",
        "points": 25970200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Whim 680ml",
        "description": "Quà vật lý",
        "points": 2565500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Whim 860ml",
        "description": "Quà vật lý",
        "points": 2850500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Gummy 700ml",
        "description": "Quà vật lý",
        "points": 2755500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Claus 1.5L",
        "description": "Quà vật lý",
        "points": 3420500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Neat 1L",
        "description": "Quà vật lý",
        "points": 2755500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bình nước Kita Sport 2L",
        "description": "Quà vật lý",
        "points": 3420500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ nạo cắt rau củ đa năng Yoko",
        "description": "Quà vật lý",
        "points": 3135500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Bộ 3 hộp đựng thực phẩm khô Hokkaido 500ml, 1400ml, 2100ml",
        "description": "Quà vật lý",
        "points": 3971500,
        "type": "Mass",
        "icon": "🍎"
    },
    {
        "name": "Pin sạc dự phòng Magnetic có chân chống Philips DLP9859 10,000mAh (Màu Đen / Trắng / Tím / Xanh)",
        "description": "Quà vật lý",
        "points": 14152700,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Pin sạc dự phòng không dây 10.000mAh Philips DLP6645 PD20W+QC3.0+15W",
        "description": "Quà vật lý",
        "points": 8835500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Pin sạc dự phòng Philips DLP5721 Digital display 20.000mAh PD65W+22.5W (Màu Đen / Xanh Navy)",
        "description": "Quà vật lý",
        "points": 19413500,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Jabra Elite 3",
        "description": "Quà vật lý",
        "points": 19974300,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Jabra Elite 4 Active",
        "description": "Quà vật lý",
        "points": 29322300,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Jabra Elite 45h",
        "description": "Quà vật lý",
        "points": 28843900,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe Bluetooth Audio-Technica ATH-S220BT",
        "description": "Quà vật lý",
        "points": 19955200,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Tai nghe in-ear bluetooth Audio-Technica ATH-CKS550XBT",
        "description": "Quà vật lý",
        "points": 36507800,
        "type": "Mass",
        "icon": "✨"
    },
    {
        "name": "Túi xách Rivacase 8831 dành cho Laptop 15.6\"",
        "description": "Quà vật lý",
        "points": 23022000,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Túi xách Rivacase 8823 dành cho Laptop 13.3\"",
        "description": "Quà vật lý",
        "points": 14569200,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Túi đeo chéo Rivacase 8511 dành cho máy tính bảng 11\"",
        "description": "Quà vật lý",
        "points": 9443500,
        "type": "Mass",
        "icon": "🎒"
    },
    {
        "name": "Điện thoại iPhone 15 pro 256GB",
        "description": "Quà vật lý",
        "points": 335734000,
        "type": "Mass",
        "icon": "📱"
    },
    {
        "name": "Apple Watch Series 9 - LTE, 41mm - Vỏ Thép Dây Thép",
        "description": "Quà vật lý",
        "points": 205329000,
        "type": "Mass",
        "icon": "✨"
    }
];