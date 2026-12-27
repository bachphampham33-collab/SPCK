
        
        const products = [
            
            { id: 1, name: "iPhone 16 Pro Max 256GB", category: "phone", price: 34990000, rating: 4.9, image: "https://cdn.beebom.com/mobile/apple-iphone-16-pro-max-front-and-back10-356w.webp", shortSpec: "Màn 6.9\" OLED 120Hz • Titan", specs: { "Màn hình": "Super Retina XDR OLED 6.9 inch", "Vi xử lý": "Apple A18 Pro", "RAM/Bộ nhớ": "8GB / 256GB" } },
            { id: 2, name: "Samsung Galaxy S24 Ultra 5G", category: "phone", price: 27990000, rating: 4.8, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:100/plain/https://cellphones.com.vn/media/catalog/product/s/s/ss-s24-ultra-den-600.png", shortSpec: "AMOLED 6.8\" • Kèm bút S Pen", specs: { "Màn hình": "Dynamic AMOLED 2X 6.8 inch", "Vi xử lý": "Snapdragon 8 Gen 3", "Camera": "200MP + Zoom 100x" } },
            { id: 3, name: "iPad Air 6 M2 11 ", category: "phone", price: 16990000, rating: 4.8, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600", shortSpec: "Chip M2 • Màn Liquid Retina", specs: { "Màn hình": "Liquid Retina 11 inch", "Vi xử lý": "Apple M2", "Bộ nhớ": "128GB" } },
            { id: 4, name: "Xiaomi 14 Ultra 5G Leica", category: "phone", price: 26990000, rating: 4.7, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600", shortSpec: "Leica 1 inch • Snapdragon 8 Gen 3", specs: { "Màn hình": "AMOLED 6.73 inch 120Hz", "Camera": "Leica 50MP 1 inch", "Sạc": "90W HyperCharge" } },
            { id: 5, name: "iPad Pro 13 M4 Ultra ", category: "phone", price: 37990000, rating: 4.9, image: "https://th.bing.com/th/id/OIP.uJiRWhrrTVWiNKv3oCHRIwHaDt?w=316&h=174&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", shortSpec: "OLED 2 lớp siêu mỏng 5.1mm", specs: { "Màn hình": "Ultra Retina XDR OLED 13 inch", "Vi xử lý": "Apple M4", "Độ mỏng": "5.1mm" } },
            { id: 6, name: "Google Pixel 9 Pro XL 256GB", category: "phone", price: 25490000, rating: 4.7, image: "https://images.unsplash.com/photo-1598327106026-d9521da673d1?w=600", shortSpec: "Camera AI Gemini Nano", specs: { "Màn hình": "LTPO OLED 6.8 inch", "Vi xử lý": "Tensor G4", "RAM": "16GB" } },
            { id: 7, name: "Samsung Galaxy Tab S9 Ultra", category: "phone", price: 24990000, rating: 4.8, image: "https://www.duchuymobile.com/images/companies/1/1-tin-moi/iphone/iphone-15/iphone-15-pro-max-gia-bao-nhieu.jpeg?1694568064914", shortSpec: "Màn 14.6\" Dynamic AMOLED • IP68", specs: { "Màn hình": "14.6 inch 120Hz", "Vi xử lý": "Snapdragon 8 Gen 2", "Kèm theo": "Bút S Pen IP68" } },
            
            { id: 8, name: "OPPO Find N3 Flip 5G", category: "phone", price: 22990000, rating: 4.6, image: "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/find-n3-flip-en/specs/find-n3-flip-gb.png", shortSpec: "Gập dọc • 3 Camera Hasselblad", specs: { "Màn hình": "AMOLED 6.8 inch gập", "Vi xử lý": "Dimensity 9200", "Camera": "Hasselblad 50MP" } },
            { id: 9, name: "Vivo X100 Pro Zeiss Camera", category: "phone", price: 21990000, rating: 4.7, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600", shortSpec: "Ống kính Zeiss Telephoto 50MP", specs: { "Màn hình": "AMOLED 6.78 inch", "Vi xử lý": "Dimensity 9300", "Sạc": "100W" } },

            
            { id: 11, name: "MacBook Pro 14 M3 16GB/512GB", category: "laptop", price: 39990000, rating: 4.8, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600", shortSpec: "Liquid Retina XDR 14.2\" • Pin 18h", specs: { "Màn hình": "14.2 inch 120Hz", "Vi xử lý": "Apple M3", "RAM/SSD": "16GB / 512GB" } },
            { id: 12, name: "Asus ROG Zephyrus G16 OLED", category: "laptop", price: 52990000, rating: 4.9, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600", shortSpec: "OLED 2.5K 240Hz • RTX 4070", specs: { "Màn hình": "16 inch OLED 240Hz", "Vi xử lý": "Core Ultra 9 185H", "VGA": "RTX 4070 8GB" } },
            { id: 13, name: "MacBook Air 15 M3 8GB/256GB", category: "laptop", price: 31990000, rating: 4.7, image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600", shortSpec: "Mỏng 11.5mm • Màn 15.3 inch", specs: { "Màn hình": "15.3 inch Retina", "Vi xử lý": "Apple M3", "Pin": "18 giờ" } },
            { id: 14, name: "Dell XPS 14 9440 Core Ultra 7", category: "laptop", price: 48990000, rating: 4.8, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600", shortSpec: "OLED 3.2K Touch • Vỏ Nhôm", specs: { "Màn hình": "14.5 inch OLED Touch", "Vi xử lý": "Core Ultra 7", "RAM/SSD": "16GB / 1TB" } },
            { id: 15, name: "Lenovo Legion Pro 5 RTX 4060", category: "laptop", price: 36990000, rating: 4.7, image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600", shortSpec: "Gaming 240Hz WQXGA • ColdFront 5.0", specs: { "Màn hình": "16 inch 240Hz", "Vi xử lý": "Core i7-14650HX", "VGA": "RTX 4060 8GB" } },
            { id: 16, name: "Acer Predator Helios Neo 16", category: "laptop", price: 38990000, rating: 4.7, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600", shortSpec: "Aeroblade 3D • Màn 165Hz", specs: { "Màn hình": "16 inch WQXGA 165Hz", "Vi xử lý": "Core i7-14700HX", "VGA": "RTX 4070 8GB" } },
            { id: 17, name: "HP Spectre x360 14 OLED Xoay Gập", category: "laptop", price: 41990000, rating: 4.8, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600", shortSpec: "Cảm ứng 2.8K OLED • Kèm Bút", specs: { "Màn hình": "14 inch 2.8K OLED Touch", "Vi xử lý": "Ultra 7 155H", "Xoay gập": "360 độ" } },
            { id: 18, name: "LG Gram Pro 17 2026 (1.29kg)", category: "laptop", price: 44990000, rating: 4.6, image: "https://m.media-amazon.com/images/I/71-KNn3lhyL.jpg", shortSpec: "Màn 17 inch WQXGA 144Hz siêu nhẹ", specs: { "Màn hình": "17 inch WQXGA 144Hz", "Vi xử lý": "Core Ultra 7", "Trọng lượng": "1.29 kg" } },
            { id: 19, name: "MSI Katana 15 i7 RTX 4060", category: "laptop", price: 28990000, rating: 4.5, image: "https://th.bing.com/th?id=OIF.HJcoq%2b5eDOZO3HnenSoQww&r=0&rs=1&pid=ImgDetMain&o=7&rm=3", shortSpec: "Bàn phím RGB 4 vùng • 144Hz", specs: { "Màn hình": "15.6 inch FHD 144Hz", "Vi xử lý": "i7-13620H", "VGA": "RTX 4060" } },
            { id: 20, name: "Apple Mac Studio M2 Max 32GB", category: "laptop", price: 54990000, rating: 4.9, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600", shortSpec: "Workstation Mini cho đồ họa đỉnh cao", specs: { "CPU/GPU": "M2 Max 12-core CPU 30-core GPU", "RAM": "32GB", "SSD": "512GB" } },

    
            { id: 21, name: "Sony WH-1000XM5 Chống Ồn", category: "audio", price: 7990000, rating: 4.7, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600", shortSpec: "Chống ồn ANC • Pin 30 giờ", specs: { "Kết nối": "Bluetooth 5.2, LDAC", "Chống ồn": "Chip V1 & QN1", "Pin": "30 giờ" } },
            { id: 22, name: "Marshall Motif II A.N.C", category: "audio", price: 4990000, rating: 4.6, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600", shortSpec: "Âm Marshall cổ điển • ANC", specs: { "Thời lượng pin": "30 giờ tổng cộng", "Chống nước": "IPX5", "Bluetooth": "5.3" } },
            { id: 23, name: "Apple AirPods Max Bluetooth USB-C", category: "audio", price: 13190000, rating: 4.8, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600", shortSpec: "Spatial Audio 3D • Khung Nhôm", specs: { "Chip": "Apple H1 kép", "ANC": "Chống ồn chủ động đỉnh cao", "Cổng sạc": "USB-C" } },
            { id: 24, name: "Apple AirPods Pro 2 MagSafe USB-C", category: "audio", price: 5790000, rating: 4.9, image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600", shortSpec: "Chip H2 • Chống ồn gấp 2 lần", specs: { "Chip": "Apple H2", "Pin": "30 giờ kèm hộp", "Chống nước": "IP54" } },
            { id: 25, name: "Loa Bluetooth JBL Charge 5 IP67", category: "audio", price: 3690000, rating: 4.7, image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600", shortSpec: "Công suất 40W RMS • Sạc ngược", specs: { "Công suất": "40W RMS", "Pin": "20 giờ", "Kháng nước": "IP67" } },
            { id: 26, name: "Loa Marshall Stanmore III", category: "audio", price: 9490000, rating: 4.8, image:"https://tse1.mm.bing.net/th/id/OIP.-IQP0hfG2zFfS-_69hYxDAHaHk?r=0&rs=1&pid=ImgDetMain&o=7&rm=30", shortSpec: "Thiết kế Vintage • Công suất 80W", specs: { "Công suất": "80W Class D", "Kết nối": "Bluetooth 5.2, RCA, AUX", "Núm vặn": "Kim loại Brass" } },
            { id: 27, name: "Bose QuietComfort Ultra Headphones", category: "audio", price: 9990000, rating: 4.8, image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600", shortSpec: "Immersive Audio 3D • Chống ồn", specs: { "Chế độ": "Quiet / Aware / Immersive", "Pin": "24 giờ", "Công nghệ": "CustomTune" } },
            { id: 28, name: "Tai Nghe HyperX Cloud III Gaming", category: "audio", price: 2490000, rating: 4.6, image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600", shortSpec: "DTS Spatial Audio • Mic 10mm", specs: { "Driver": "53mm Neodymium", "Đệm tai": "Memory Foam", "Kết nối": "USB-C, 3.5mm" } },
            { id: 29, name: "Loa Harman Kardon Aura Studio 4", category: "audio", price: 6890000, rating: 4.8, image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600", shortSpec: "Đèn LED múa nhạc • Subwoofer 130W", specs: { "Công suất": "130W RMS", "Đèn LED": "5 chế độ hiệu ứng", "Loa Sub": "130mm" } },
            { id: 30, name: "Sennheiser Momentum TW 4", category: "audio", price: 7490000, rating: 4.7, image: "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=600", shortSpec: "Snapdragon Sound • Bluetooth 5.4", specs: { "Driver": "TrueResponse 7mm", "Codec": "aptX Lossless", "Pin": "30 giờ" } },

        
            { id: 31, name: "Bàn Phím NuPhy Air75 V2", category: "accessory", price: 2890000, rating: 4.6, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600", shortSpec: "Low-profile • 3 Mode kết nối", specs: { "Layout": "75%", "Switch": "NuPhy Low-profile", "Tương thích": "Mac / Win" } },
            { id: 32, name: "Logitech G Pro X Superlight 2", category: "accessory", price: 3690000, rating: 4.9, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600", shortSpec: "60g siêu nhẹ • HERO 2 32K DPI", specs: { "Trọng lượng": "60g", "Cảm biến": "HERO 2 32.000 DPI", "Polling rate": "4000Hz" } },
            { id: 33, name: "Sạc Dự Phòng Anker Prime 200W", category: "accessory", price: 3290000, rating: 4.8, image: "https://cdn.chiaki.vn/unsafe/0x960/left/top/smart/filters:quality(75)/https://chiaki.vn/upload/product-gallery/108855/pin-sac-du-phong-anker-335-powercore-20k-a1288-20000mah-sac-nhanh-pd-20w-1710474829108855.jpg", shortSpec: "20.000mAh • Màn hình OLED 200W", specs: { "Dung lượng": "20.000mAh", "Cổng sạc": "2x USB-C 100W, 1x USB-A", "Màn hình": "TFT màu real-time" } },
            { id: 34, name: "Akko MOD007B PC Santorini", category: "accessory", price: 2990000, rating: 4.7, image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600", shortSpec: "Magnetic Switch • Rapid Trigger 0.1mm", specs: { "Layout": "75% Hotswap", "Switch": "Akko Magnetic", "Rapid Trigger": "Tùy chỉnh 0.1mm - 4.0mm" } },
            { id: 35, name: "Razer DeathAdder V3 Pro 63g", category: "accessory", price: 3490000, rating: 4.8, image: "https://th.bing.com/th?id=OIF.VBwdXKCcBwBpq%2f1zuQDgQA&r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", shortSpec: "Công thái học • Focus Pro 30K", specs: { "Trọng lượng": "63g", "Cảm biến": "Focus Pro 30K", "Pin": "90 giờ" } },
            { id: 36, name: "Tay Cầm Xbox Wireless Controller", category: "accessory", price: 1590000, rating: 4.8, image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600", shortSpec: "Cho PC / Xbox / Phone • Bluetooth", specs: { "Kết nối": "Bluetooth, Xbox Wireless, USB-C", "Rung": "Impulse Triggers" } },
            { id: 37, name: "Củ Sạc Ugreen Nexode 100W GaN", category: "accessory", price: 1290000, rating: 4.7, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600", shortSpec: "4 Cổng (3 C + 1 A) • Sạc Laptop", specs: { "Công suất": "100W Max", "Công nghệ": "GaN Fast", "Bảo vệ": "Thermal Guard" } },
            { id: 38, name: "SSD NVMe Samsung 990 Pro 2TB", category: "accessory", price: 4990000, rating: 4.9, image: "https://tse2.mm.bing.net/th/id/OIP.jUWOu8sx07wSxY0s-T9GggHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", shortSpec: "Đọc 7.450 MB/s • PCIe Gen 4", specs: { "Dung lượng": "2TB", "Tốc độ đọc/ghi": "7450 / 6900 MB/s", "Bảo hành": "5 năm" } },
            { id: 39, name: "Webcam Elgato Facecam Pro 4K60", category: "accessory", price: 7890000, rating: 4.8, image: "https://tse3.mm.bing.net/th/id/OIP.xLCtxMdYlSisETScJV4PbgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", shortSpec: "Sony STARVIS CMOS • 4K 60fps", specs: { "Độ phân giải": "4K at 60fps", "Ống kính": "Elgato Prime f/2.0", "Kết nối": "USB 3.0 Type-C" } },
            { id: 40, name: "Đế Tản Nhiệt Cooler Master Ergo IV", category: "accessory", price: 890000, rating: 4.5, image: "https://th.bing.com/th/id/OIP.VmvXxPFFiZRH_H8-LAy6_gHaHa?w=187&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", shortSpec: "Quạt 140mm LED • 5 Nấc độ cao", specs: { "Tương thích": "Laptop 10-17 inch", "Tốc độ quạt": "1400 RPM", "Hub": "4 Cổng USB 2.0" } },

        
            { id: 41, name: "Apple Watch Ultra 2 Alpine Loop", category: "smartwatch", price: 21490000, rating: 4.9, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600", shortSpec: "Khung Titan 49mm • Chống nước 100m", specs: { "Màn hình": "Retina Always-On 3000 nits", "Pin": "36 - 72 giờ", "Vỏ": "Titan Sapphire" } },
            { id: 42, name: "Galaxy Watch6 Classic 47mm", category: "smartwatch", price: 8490000, rating: 4.7, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", shortSpec: "Viền xoay vật lý • Đo huyết áp & ECG", specs: { "Màn hình": "Super AMOLED 1.5 inch", "Hệ điều hành": "Wear OS", "Sức khỏe": "BIA, ECG, Nhịp tim" } },
            { id: 43, name: "Apple Watch Series 9 GPS 45mm", category: "smartwatch", price: 10490000, rating: 4.8, image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600", shortSpec: "Chip S9 SiP • Cảm ứng Double Tap", specs: { "Màn hình": "2000 nits Always-On", "Chip": "Apple S9 SiP", "Sức khỏe": "ECG, SpO2" } },
            { id: 44, name: "Garmin Fenix 7 Pro Sapphire Solar", category: "smartwatch", price: 23990000, rating: 4.9, image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600", shortSpec: "Sạc mặt trời • Bản đồ TopoActive", specs: { "Màn hình": "MIP Sapphire Solar 1.3 inch", "Pin": "22 ngày Smartwatch", "Đèn pin": "LED tích hợp" } },
            { id: 45, name: "Garmin Forerunner 965 OLED", category: "smartwatch", price: 16490000, rating: 4.8, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600", shortSpec: "Chuyên Chạy bộ • AMOLED 1.4\"", specs: { "Màn hình": "AMOLED 1.4 inch", "Khung": "Titanium", "Pin GPS": "23 ngày" } },
            { id: 46, name: "Xiaomi Watch 2 Pro Wear OS", category: "smartwatch", price: 5990000, rating: 4.6, image: "https://th.bing.com/th?id=OIF.BUNy2YIVwfrBxRU%2fFgTTwg&r=0&rs=1&pid=ImgDetMain&o=7&rm=3", shortSpec: "Snapdragon W5+ Gen 1 • Tải CH Play", specs: { "Màn hình": "AMOLED 1.43 inch", "Hệ điều hành": "Google Wear OS", "Thao tác": "Núm xoay kim loại" } },
            { id: 47, name: "Huawei Watch GT 4 46mm Dây Thép", category: "smartwatch", price: 5990000, rating: 4.7, image: "https://cdn1.smartprix.com/rx-iklR6yWw4-w280-h280/huawei-watch-gt-6.webp", shortSpec: "Thiết kế Bát Giác • Pin trâu 14 ngày", specs: { "Màn hình": "AMOLED 1.43 inch", "Pin": "14 ngày", "Định vị": "GPS 5 hệ thống" } },
            { id: 48, name: "Amazfit T-Rex Ultra 2 ", category: "smartwatch", price: 9990000, rating: 4.8, image: "https://s13emagst.akamaized.net/products/120685/120684514/images/res_6de4b725bc6c349810849df428723024.jpg?width=720&height=720&hash=0AF8B879900940DED3FF8733F41CBF47", shortSpec: "Chịu nhiệt -30°C • Thép 316L", specs: { "Màn hình": "1000 nits AMOLED", "Chuẩn": "MIL-STD-810G, Chống lặn 30m", "Pin": "20 ngày" } },
            { id: 49, name: "Samsung Galaxy Watch FE 40mm", category: "smartwatch", price: 4990000, rating: 4.5, image: "https://tse1.mm.bing.net/th/id/OIP.S6BPYTRz4TVbUCu3nqXFJQAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", shortSpec: "Nhỏ gọn 40mm • Kính Sapphire", specs: { "Màn hình": "Super AMOLED 1.2 inch", "Nặng": "26.6g", "Tính năng": "100+ bài tập" } },
            { id: 50, name: "Apple Watch SE 2 GPS 44mm", category: "smartwatch", price: 6990000, rating: 4.6, image: "https://th.bing.com/th?id=OIF.QWfn%2fK287Hv7ZyUkVQkmNA&r=0&rs=1&pid=ImgDetMain&o=7&rm=3", shortSpec: "Phát hiện va chạm • Khung Nhôm", specs: { "Màn hình": "Retina LTPO OLED", "Chip": "Apple S8", "Tính năng": "Té ngã, nhịp tim" } }
        ];

        const categoryLabels = { phone: "Điện thoại / Tablet", laptop: "Laptop / Máy tính", audio: "Tai nghe / Âm thanh", accessory: "Phụ kiện & Linh kiện", smartwatch: "Đồng hồ thông minh" };

        let cart = JSON.parse(localStorage.getItem("techzone_cart") || "[]");
        let compareList = JSON.parse(localStorage.getItem("techzone_compare") || "[]");
        let users = JSON.parse(localStorage.getItem("techzone_users") || "[]");
        let currentUser = JSON.parse(localStorage.getItem("techzone_current_user") || "null");
        let discountRate = 0;

        const productGrid = document.getElementById("productGrid");
        const resultCount = document.getElementById("resultCount");
        const cartBadge = document.getElementById("cartBadge");
        const compareBadge = document.getElementById("compareBadge");
        const cartItemsEl = document.getElementById("cartItems");
        const cartSubtotalEl = document.getElementById("cartSubtotal");
        const cartDiscountEl = document.getElementById("cartDiscount");
        const discountRowEl = document.getElementById("discountRow");
        const cartTotalEl = document.getElementById("cartTotal");
        const cartDrawer = document.getElementById("cartDrawer");
        const detailModal = document.getElementById("detailModal");
        const compareModal = document.getElementById("compareModal");
        const authModal = document.getElementById("authModal");
        const overlay = document.getElementById("overlay");
        const searchInput = document.getElementById("searchInput");
        const priceRange = document.getElementById("priceRange");
        const priceDisplay = document.getElementById("priceDisplay");
        const sortSelect = document.getElementById("sortSelect");
        const userAuthContainer = document.getElementById("userAuthContainer");

        const tabLoginBtn = document.getElementById("tabLoginBtn");
        const tabRegisterBtn = document.getElementById("tabRegisterBtn");
        const loginForm = document.getElementById("loginForm");
        const registerForm = document.getElementById("registerForm");

        function formatVND(amount) { return Math.round(amount).toLocaleString("vi-VN") + "đ"; }
        function saveState() {
            localStorage.setItem("techzone_cart", JSON.stringify(cart));
            localStorage.setItem("techzone_compare", JSON.stringify(compareList));
            localStorage.setItem("techzone_users", JSON.stringify(users));
            localStorage.setItem("techzone_current_user", JSON.stringify(currentUser));
        }
        function showToast(message) {
            const toast = document.getElementById("toast");
            toast.textContent = message; toast.style.display = "block";
            clearTimeout(showToast.timer);
            showToast.timer = setTimeout(() => { toast.style.display = "none"; }, 2400);
        }

        function renderAuthHeader() {
            if (currentUser) {
                userAuthContainer.innerHTML = `<div class="user-profile-menu"><span class="user-name"><i class="fa-solid fa-user-check"></i> ${currentUser.name}</span><button class="btn btn-secondary" onclick="logoutUser()"><i class="fa-solid fa-right-from-bracket"></i> Thoát</button></div>`;
            } else {
                userAuthContainer.innerHTML = `<button class="btn btn-primary" onclick="openAuthModal()"><i class="fa-solid fa-user"></i> <span>Đăng Nhập</span></button>`;
            }
        }

        function openAuthModal() { closeAllModals(); authModal.classList.add("open"); overlay.classList.add("active"); }
        function switchAuthTab(tab) {
            if (tab === "login") { tabLoginBtn.classList.add("active"); tabRegisterBtn.classList.remove("active"); loginForm.style.display = "flex"; registerForm.style.display = "none"; }
            else { tabRegisterBtn.classList.add("active"); tabLoginBtn.classList.remove("active"); registerForm.style.display = "flex"; loginForm.style.display = "none"; }
        }
        function logoutUser() { currentUser = null; saveState(); renderAuthHeader(); showToast("Đã đăng xuất!"); }

        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;
            const found = users.find(u => u.email === email && u.password === password);
            if (found) { currentUser = { name: found.name, email: found.email }; saveState(); renderAuthHeader(); closeAllModals(); showToast(`Chào mừng ${found.name}!`); loginForm.reset(); }
            else { showToast("Sai email hoặc mật khẩu!"); }
        });

        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("regName").value.trim();
            const email = document.getElementById("regEmail").value.trim();
            const password = document.getElementById("regPassword").value;
            const confirmPassword = document.getElementById("regConfirmPassword").value;
            if (password !== confirmPassword) { showToast("Mật khẩu không khớp!"); return; }
            if (users.some(u => u.email === email)) { showToast("Email đã được đăng ký!"); return; }
            users.push({ name, email, password }); currentUser = { name, email };
            saveState(); renderAuthHeader(); closeAllModals(); showToast("Đăng ký thành công!"); registerForm.reset();
        });

        tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
        tabRegisterBtn.addEventListener("click", () => switchAuthTab("register"));
        document.getElementById("closeAuthModal").addEventListener("click", closeAllModals);

        function renderProducts(list) {
            resultCount.textContent = `Hiển thị ${list.length} sản phẩm`;
            if (list.length === 0) { productGrid.innerHTML = `<p>Không tìm thấy sản phẩm nào.</p>`; return; }
            productGrid.innerHTML = list.map(p => {
                const isCompared = compareList.includes(p.id);
                return `
                    <article class="product-card">
                        <div>
                            <img src="${p.image}" alt="${p.name}" class="product-img">
                            <div class="product-meta-top">
                                <span>${categoryLabels[p.category]}</span>
                                <span class="product-rating"><i class="fa-solid fa-star"></i> ${p.rating}</span>
                            </div>
                            <h3 class="product-title">${p.name}</h3>
                            <p class="product-spec-preview">${p.shortSpec}</p>
                        </div>
                        <div>
                            <div class="product-price">${formatVND(p.price)}</div>
                            <div class="card-actions">
                                <button class="btn btn-primary" onclick="addToCart(${p.id})"><i class="fa-solid fa-cart-plus"></i> Thêm giỏ</button>
                                <button class="btn btn-secondary" onclick="openDetailModal(${p.id})"><i class="fa-solid fa-eye"></i></button>
                            </div>
                            <div class="card-secondary-row">
                                <button class="btn btn-outline ${isCompared ? "active-compare" : ""}" onclick="toggleCompare(${p.id})">
                                    <i class="fa-solid fa-scale-balanced"></i> ${isCompared ? "Đã chọn so sánh" : "So sánh"}
                                </button>
                            </div>
                        </div>
                    </article>
                `;
            }).join("");
        }

        function filterAndRender() {
            const keyword = searchInput.value.trim().toLowerCase();
            const maxPrice = Number(priceRange.value);
            const activeCat = document.querySelector(".cat-btn.active").dataset.category;
            const sortBy = sortSelect.value;
            let filtered = products.filter(p => {
                const matchName = p.name.toLowerCase().includes(keyword) || p.shortSpec.toLowerCase().includes(keyword) || p.category.toLowerCase().includes(keyword);
                const matchPrice = p.price <= maxPrice;
                const matchCat = activeCat === "all" || p.category === activeCat;
                return matchName && matchPrice && matchCat;
            });
            if (sortBy === "price-low") filtered.sort((a, b) => a.price - b.price);
            if (sortBy === "price-high") filtered.sort((a, b) => b.price - a.price);
            if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);
            renderProducts(filtered);
        }

        function addToCart(productId) {
            const p = products.find(item => item.id === productId);
            const existing = cart.find(i => i.id === productId);
            if (existing) existing.qty += 1; else cart.push({ ...p, qty: 1 });
            saveState(); updateCartUI(); showToast(`Đã thêm "${p.name}" vào giỏ!`);
        }
        function changeQty(id, delta) {
            const item = cart.find(i => i.id === id); if (!item) return;
            item.qty += delta; if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
            saveState(); updateCartUI();
        }
        function removeFromCart(id) { cart = cart.filter(i => i.id !== id); saveState(); updateCartUI(); }

        function updateCartUI() {
            cartBadge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
            const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
            const discountAmount = subtotal * discountRate;
            cartSubtotalEl.textContent = formatVND(subtotal);
            if (discountAmount > 0) { discountRowEl.style.display = "flex"; cartDiscountEl.textContent = `-${formatVND(discountAmount)}`; }
            else discountRowEl.style.display = "none";
            cartTotalEl.textContent = formatVND(subtotal - discountAmount);
            if (cart.length === 0) { cartItemsEl.innerHTML = `<p style="color: var(--text-muted);">Giỏ hàng trống.</p>`; return; }
            cartItemsEl.innerHTML = cart.map(i => `
                <div class="cart-item">
                    <img src="${i.image}" alt="${i.name}">
                    <div class="cart-item-info">
                        <h4>${i.name}</h4>
                        <div class="cart-item-price">${formatVND(i.price)}</div>
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="changeQty(${i.id}, -1)">-</button>
                            <span>${i.qty}</span>
                            <button class="qty-btn" onclick="changeQty(${i.id}, 1)">+</button>
                            <button class="remove-link" onclick="removeFromCart(${i.id})">Xóa</button>
                        </div>
                    </div>
                </div>
            `).join("");
        }

        function openDetailModal(productId) {
            const p = products.find(i => i.id === productId); if (!p) return;
            const specRows = Object.entries(p.specs).map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join("");
            document.getElementById("detailModalContent").innerHTML = `
                <div class="modal-header"><h3>${p.name}</h3><button class="close-btn" onclick="closeAllModals()">&times;</button></div>
                <div class="detail-body">
                    <div class="detail-top">
                        <img src="${p.image}" alt="${p.name}">
                        <div>
                            <p style="color: var(--text-muted);">Danh mục: ${categoryLabels[p.category]}</p>
                            <div class="product-price">${formatVND(p.price)}</div>
                            <p style="margin-bottom: 12px;">Đánh giá: <strong>${p.rating} / 5.0</strong></p>
                            <button class="btn btn-primary" onclick="addToCart(${p.id}); closeAllModals();"><i class="fa-solid fa-cart-plus"></i> Thêm Giỏ Hàng</button>
                        </div>
                    </div>
                    <h4>Thông số kỹ thuật</h4>
                    <ul class="spec-list">${specRows}</ul>
                </div>
            `;
            detailModal.classList.add("open"); overlay.classList.add("active");
        }

        function toggleCompare(id) {
            if (compareList.includes(id)) { compareList = compareList.filter(i => i !== id); showToast("Đã bỏ so sánh."); }
            else { if (compareList.length >= 3) { showToast("Tối đa 3 sản phẩm so sánh!"); return; } compareList.push(id); showToast("Đã thêm vào so sánh."); }
            saveState(); updateCompareBadge(); filterAndRender();
        }
        function updateCompareBadge() { compareBadge.textContent = compareList.length; }

        function openCompareModal() {
            const container = document.getElementById("compareTableContainer");
            const items = products.filter(p => compareList.includes(p.id));
            if (items.length < 2) { container.innerHTML = `<div style="padding: 20px;"><p>Chọn ít nhất 2 sản phẩm để so sánh.</p></div>`; }
            else {
                const specKeys = Array.from(new Set(items.flatMap(i => Object.keys(i.specs))));
                container.innerHTML = `
                    <div style="padding: 20px; overflow-x: auto;">
                        <table class="compare-table">
                            <thead><tr><th>Tiêu chí</th>${items.map(i => `<th>${i.name}</th>`).join("")}</tr></thead>
                            <tbody>
                                <tr><td><strong>Giá</strong></td>${items.map(i => `<td><strong>${formatVND(i.price)}</strong></td>`).join("")}</tr>
                                ${specKeys.map(k => `<tr><td><strong>${k}</strong></td>${items.map(i => `<td>${i.specs[k] || "—"}</td>`).join("")}</tr>`).join("")}
                            </tbody>
                        </table>
                    </div>
                `;
            }
            compareModal.classList.add("open"); overlay.classList.add("active");
        }

        function closeAllModals() {
            cartDrawer.classList.remove("open"); detailModal.classList.remove("open");
            compareModal.classList.remove("open"); authModal.classList.remove("open"); overlay.classList.remove("active");
        }

        const themeToggle = document.getElementById("themeToggle");
        function setTheme(theme) {
            const html = document.documentElement;
            const isDark = theme === "dark";
            html.setAttribute("data-theme", isDark ? "dark" : "light");
            const themeIcon = themeToggle.querySelector("i");
            themeIcon.classList.toggle("fa-moon", !isDark);
            themeIcon.classList.toggle("fa-sun", isDark);
            const label = isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối";
            themeToggle.title = label;
            themeToggle.setAttribute("aria-label", label);
            localStorage.setItem("techzone_theme", isDark ? "dark" : "light");
        }
        setTheme(localStorage.getItem("techzone_theme") === "dark" ? "dark" : "light");
        themeToggle.addEventListener("click", () => {
            setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
        });
        document.getElementById("cartBtn").addEventListener("click", () => { closeAllModals(); cartDrawer.classList.add("open"); overlay.classList.add("active"); });
        document.getElementById("openCompareBtn").addEventListener("click", () => { closeAllModals(); openCompareModal(); });
        document.getElementById("closeCart").addEventListener("click", closeAllModals);
        document.getElementById("closeCompare").addEventListener("click", closeAllModals);
        overlay.addEventListener("click", closeAllModals);

        document.querySelectorAll(".cat-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active"); filterAndRender();
            });
        });

        searchInput.addEventListener("input", filterAndRender);
        priceRange.addEventListener("input", (e) => { priceDisplay.textContent = formatVND(Number(e.target.value)); filterAndRender(); });
        sortSelect.addEventListener("change", filterAndRender);
        document.getElementById("resetFiltersBtn").addEventListener("click", () => {
            searchInput.value = ""; priceRange.value = 60000000; priceDisplay.textContent = formatVND(60000000); sortSelect.value = "default";
            document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
            document.querySelector('.cat-btn[data-category="all"]').classList.add("active");
            filterAndRender(); showToast("Đã đặt lại bộ lọc.");
        });

        document.getElementById("applyCouponBtn").addEventListener("click", () => {
            if (document.getElementById("couponInput").value.trim().toUpperCase() === "TECHZONE10") { discountRate = 0.1; showToast("Giảm 10% thành công!"); }
            else { discountRate = 0; showToast("Mã sai! Thử TECHZONE10"); }
            updateCartUI();
        });

        document.getElementById("checkoutBtn").addEventListener("click", () => {
            if (cart.length === 0) { showToast("Giỏ hàng trống!"); return; }
            showToast(`Cảm ơn ${currentUser ? currentUser.name : "bạn"} đã mua hàng!`);
            cart = []; discountRate = 0; saveState(); updateCartUI(); closeAllModals();
        });

        priceDisplay.textContent = formatVND(Number(priceRange.value));
        renderAuthHeader(); updateCompareBadge(); updateCartUI(); filterAndRender();
