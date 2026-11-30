/* ==========================================================================
   Atelier Web — i18n.js
   Six-language dictionary (EN · KO · JA · ZH · ES · VI) + instant switch engine.
   Resolution order: ?lang= → localStorage.aw_lang → device language
   (ko · ja · zh · es · vi, anything else en).
   Prices stay in KRW; other languages add the local currency from a live rate:
   $82 (₩110,000).
   ========================================================================== */
(function (global) {
  'use strict';

  var LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'vi'];
  var LABEL = { en: 'EN', ko: 'KO', ja: 'JA', zh: 'ZH', es: 'ES', vi: 'VI' };
  var HTML_LANG = { en: 'en', ko: 'ko', ja: 'ja', zh: 'zh-CN', es: 'es', vi: 'vi' };

  /* [key, en, ko, ja, zh, es, vi] */
  var ROWS = [
    /* ---- header / common ---- */
    ['meta_title', 'Atelier Web — Design studio & online shop', 'Atelier Web — 디자인 스튜디오 & 온라인 숍', 'Atelier Web — デザインスタジオ＆オンラインショップ', 'Atelier Web — 设计工作室与在线商店', 'Atelier Web — Estudio y tienda de diseño', 'Atelier Web — Studio & cửa hàng thiết kế'],
    ['brand_sub', 'Design studio & commerce', '디자인 스튜디오 & 커머스', 'デザインスタジオ＆コマース', '设计工作室与商店', 'Estudio y tienda de diseño', 'Studio & cửa hàng thiết kế'],
    ['nav_home', 'Home', '홈', 'ホーム', '首页', 'Inicio', 'Trang chủ'],
    ['nav_service', 'Design service', '디자인 서비스', 'デザインサービス', '设计服务', 'Servicios', 'Dịch vụ'],
    ['nav_portfolio', 'Portfolio', '포트폴리오', 'ポートフォリオ', '作品集', 'Portafolio', 'Dự án'],
    ['nav_process', 'Process', '프로세스', '制作の流れ', '流程', 'Proceso', 'Quy trình'],
    ['nav_about', 'About', '소개', '紹介', '关于', 'Nosotros', 'Giới thiệu'],
    ['nav_contact', 'Contact', '문의', 'お問い合わせ', '联系', 'Contacto', 'Liên hệ'],
    ['nav_cart', 'Cart', '장바구니', 'カート', '购物车', 'Carrito', 'Giỏ hàng'],
    ['nav_mypage', 'My page', '마이페이지', 'マイページ', '我的页面', 'Mi página', 'Trang của tôi'],
    ['nav_admin', 'Admin', '관리자', '管理', '管理', 'Admin', 'Quản trị'],
    ['cta_start', 'Start a project', '프로젝트 시작', '相談する', '开始项目', 'Empezar', 'Bắt đầu'],
    ['cta_products', 'All products', '전체 상품', '全商品', '全部商品', 'Todos los productos', 'Tất cả sản phẩm'],
    ['lang_label', 'Language', '언어', '言語', '语言', 'Idioma', 'Ngôn ngữ'],
    ['menu_open', 'Menu', '메뉴', 'メニュー', '菜单', 'Menú', 'Menu'],
    ['menu_close', 'Close', '닫기', '閉じる', '关闭', 'Cerrar', 'Đóng'],
    ['close', 'Close', '닫기', '閉じる', '关闭', 'Cerrar', 'Đóng'],
    ['back_to_products', 'All products', '상품 목록으로', '商品一覧へ', '返回商品列表', 'Volver a productos', 'Về danh sách'],

    /* ---- home hero ---- */
    ['hero_kicker', 'ATELIER WEB — CREATIVE DESIGN STUDIO', 'ATELIER WEB — CREATIVE DESIGN STUDIO', 'ATELIER WEB — CREATIVE DESIGN STUDIO', 'ATELIER WEB — CREATIVE DESIGN STUDIO', 'ATELIER WEB — CREATIVE DESIGN STUDIO', 'ATELIER WEB — CREATIVE DESIGN STUDIO'],
    ['hero_title', 'One Studio.<br><em>Every</em> Design<br>Your Brand Needs.', '브랜드에 필요한<br><em>모든 디자인,</em><br>하나의 스튜디오에서.', 'ブランドに必要な<br><em>すべてのデザインを、</em><br>ひとつのスタジオで。', '品牌所需的<br><em>一切设计，</em><br>都在同一个工作室。', '<em>Todo</em> el diseño<br>que tu marca necesita,<br>en un solo estudio.', '<em>Mọi</em> thiết kế<br>thương hiệu cần,<br>trong một studio.'],
    ['hero_lede', 'From brand identity and websites to e-commerce, digital marketing, and print design. We bring your brand together, from start to finish.', '로고와 브랜딩부터 웹사이트, 상세페이지, 마케팅, 인쇄물까지.<br>브랜드의 시작과 성장을 함께 디자인합니다.<br>브랜드를 만들고, 세상에 선보이고, 성장시키는 모든 과정에 필요한 디자인을 제공합니다.', 'ロゴとブランディングからウェブサイト、詳細ページ、マーケティング、印刷物まで。<br>ブランドの始まりと成長を一緒にデザインします。<br>ブランドをつくり、世に送り出し、成長させるすべての過程に必要なデザインを提供します。', '从标志与品牌设计到网站、详情页、营销与印刷品。<br>与品牌一同起步并成长。<br>为品牌的创建、亮相与成长的每个过程提供所需的设计。', 'De la identidad de marca y los sitios web al e-commerce, el marketing digital y el diseño impreso.<br>Diseñamos el inicio y el crecimiento de tu marca.<br>Ofrecemos el diseño que cada etapa necesita: crear la marca, presentarla y hacerla crecer.', 'Từ logo và nhận diện thương hiệu đến website, trang chi tiết, marketing và ấn phẩm in.<br>Đồng hành thiết kế từ khởi đầu đến khi thương hiệu lớn mạnh.<br>Cung cấp thiết kế cho mọi bước: tạo dựng thương hiệu, giới thiệu và phát triển.'],
    ['hero_cta1', 'EXPLORE SERVICES', '디자인 상품 보기', 'デザインサービスを見る', '浏览设计服务', 'Ver servicios', 'Xem dịch vụ'],
    ['hero_cta2', 'VIEW OUR WORKS', '포트폴리오 보기', '作品を見る', '查看作品', 'Ver proyectos', 'Xem dự án'],
    ['hero_fact1', 'BRANDING', 'BRANDING', 'BRANDING', 'BRANDING', 'BRANDING', 'BRANDING'],
    ['hero_fact2', 'DIGITAL', 'DIGITAL', 'DIGITAL', 'DIGITAL', 'DIGITAL', 'DIGITAL'],
    ['hero_fact3', 'CREATIVE', 'CREATIVE', 'CREATIVE', 'CREATIVE', 'CREATIVE', 'CREATIVE'],
    ['hp_kick', 'Live preview', '실시간 미리보기', 'ライブプレビュー', '实时预览', 'Vista previa', 'Xem trước'],
    ['hp_title', 'One page.<br>Six languages.', '한 페이지.<br>여섯 언어.', '1ページ。<br>6言語。', '一个页面。<br>六种语言。', 'Una página.<br>Seis idiomas.', 'Một trang.<br>Sáu ngôn ngữ.'],
    ['hp_sub', 'Tap a language — the page rewrites in place.', '언어를 누르면 페이지가 그 자리에서 바뀝니다.', '言語を押すと、その場で書き換わります。', '点击语言，页面就地切换。', 'Toca un idioma y la página cambia en el sitio.', 'Chạm ngôn ngữ, trang đổi ngay tại chỗ.'],
    ['hp_shot', 'Signature · 01', '시그니처 · 01', 'シグネチャー · 01', '招牌 · 01', 'Firma · 01', 'Đặc trưng · 01'],
    ['hp_badge', 'Live language switch', '실시간 언어 전환', 'その場で言語切替', '即时语言切换', 'Cambio instantáneo', 'Chuyển ngôn ngữ tức thì'],
    ['hp_badge_sub', 'No reload · no widget', '새로고침 없음 · 위젯 없음', '再読込なし・外部ウィジェットなし', '无需刷新 · 无第三方插件', 'Sin recarga · sin widget', 'Không tải lại · không widget'],
    ['live_band_kicker', 'Live preview', '실시간 미리보기', 'ライブプレビュー', '实时预览', 'Vista previa', 'Xem trước'],
    ['live_band_title', 'Six languages, in one website.', '여섯 개 언어, 하나의 웹사이트에서.', '6つの言語を、ひとつのウェブサイトで。', '六种语言，在同一个网站里。', 'Seis idiomas, en un solo sitio web.', 'Sáu ngôn ngữ, trong một website.'],
    ['live_band_body', 'Switch the content to the language you want without leaving the page. Try the multilingual build we deliver for global customers.', '별도의 페이지 이동 없이 원하는 언어로 콘텐츠를 전환할 수 있습니다. 글로벌 고객을 위한 다국어 웹사이트 제작 역량을 직접 확인해 보세요.', 'ページを移動せずに、見たい言語へ切り替えられます。海外のお客様向けに提供する多言語サイトの仕組みをその場でご確認ください。', '无需跳转页面即可切换所需语言。请直接体验我们为全球客户提供的多语网站制作能力。', 'Cambia el contenido al idioma que quieras sin salir de la página. Comprueba la capacidad multilingüe que entregamos a clientes globales.', 'Chuyển nội dung sang ngôn ngữ bạn muốn mà không cần rời trang. Trải nghiệm năng lực website đa ngôn ngữ cho khách hàng toàn cầu.'],
    ['live_band_note', 'This page runs on the same switch.', '이 페이지도 같은 방식으로 동작합니다.', 'このページも同じ仕組みで動いています。', '本页面也使用同一套切换。', 'Esta página usa el mismo selector.', 'Trang này cũng dùng bộ chuyển này.'],

    /* ---- about ---- */
    ['about_kicker', '01 ABOUT ATELIER WEB', '01 ABOUT ATELIER WEB', '01 ATELIER WEBについて', '01 关于 ATELIER WEB', '01 SOBRE ATELIER WEB', '01 GIỚI THIỆU ATELIER WEB'],
    ['about_quote', 'Beyond good design,<br>we build brand value.', '좋은 디자인을 넘어,<br>브랜드의 가치를 만듭니다.', '良いデザインを超えて、<br>ブランドの価値を形にします。', '超越好的设计，<br>创造品牌的价值。', 'Más allá del buen diseño,<br>creamos valor de marca.', 'Không chỉ là thiết kế đẹp,<br>chúng tôi tạo nên giá trị thương hiệu.'],
    ['about_p1', 'Good design begins with understanding the brand. With more than ten years of design experience,<br>we find the character and value a brand holds and add the detail that makes design remembered.', '좋은 디자인은 브랜드를 이해하는 것에서 시작됩니다. 10년 이상의 디자인 경험을 바탕으로<br>브랜드가 가진 개성과 가치를 발견하고, 세심한 디테일을 더해 오래 기억되는 디자인을 만듭니다.', '良いデザインは、ブランドを理解することから始まります。10年以上のデザイン経験をもとに<br>ブランドが持つ個性と価値を見つけ、細やかなディテールを加えて、長く記憶に残るデザインをつくります。', '好的设计始于对品牌的理解。凭借十余年的设计经验，<br>我们发掘品牌独有的个性与价值，以细腻的考量打造令人长久铭记的设计。', 'El buen diseño empieza por entender la marca. Con más de diez años de experiencia,<br>descubrimos la personalidad y el valor de cada marca y añadimos el detalle que hace que un diseño se recuerde.', 'Thiết kế tốt bắt đầu từ việc hiểu thương hiệu. Với hơn mười năm kinh nghiệm,<br>chúng tôi tìm ra cá tính và giá trị riêng của thương hiệu, thêm vào từng chi tiết để tạo nên một thiết kế đáng nhớ.'],
    ['about_p2', 'Because the same team designs and produces, the price at checkout is the whole price. No hand-off, no separate production quote, no agency retainer.', '디자인과 제작을 같은 팀이 하기 때문에 결제 화면의 금액이 전부입니다. 외주 전달도, 별도 제작 견적도, 에이전시 리테이너도 없습니다.', 'デザインと制作を同じチームが行うため、決済画面の金額がすべてです。外注への引き継ぎも、別途の制作見積もりも、月額顧問料もありません。', '由于设计与制作由同一团队完成，结算页面的金额就是全部费用。没有转包、没有另行报价、没有月度顾问费。', 'Como el mismo equipo diseña y produce, el importe del pago es el total. Sin traspasos ni cuotas de agencia.', 'Vì cùng một đội thiết kế và sản xuất, số tiền ở bước thanh toán là toàn bộ. Không chuyển giao, không báo giá riêng.'],
    ['metric1', 'Years Experience', '디자인 경력', 'デザイン歴', '设计经验', 'Años de experiencia', 'Kinh nghiệm thiết kế'],
    ['metric2', 'Languages', '지원 언어', '対応言語', '支持语言', 'Idiomas', 'Ngôn ngữ'],
    ['metric3', 'Design Studio', '원스톱 디자인', 'ワンストップ制作', '一站式设计', 'Estudio integral', 'Thiết kế trọn gói'],
    ['metric4', 'Personal Service', '전담 디자인', '専任デザイン', '专属设计', 'Servicio personal', 'Thiết kế riêng'],

    /* ---- services section ---- */
    ['svc_kicker', '02 DESIGN SERVICES', '02 DESIGN SERVICES', '02 デザインサービス', '02 设计服务', '02 SERVICIOS DE DISEÑO', '02 DỊCH VỤ THIẾT KẾ'],
    ['svc_title', 'Design Services<br>Tailored to Your Needs.', '필요에 따라 선택하는<br>디자인 서비스.', '必要なものを選べる<br>デザインサービス。', '按需选择的<br>设计服务。', 'Servicios de diseño<br>según lo que necesitas.', 'Dịch vụ thiết kế<br>theo nhu cầu của bạn.'],
    ['svc_lede', 'From logos and brand identity to websites, detail pages, marketing content and print.<br>Atelier Web connects every design a brand needs into one flow.', '로고와 브랜드 아이덴티티부터 웹사이트, 상세페이지, 마케팅 콘텐츠, 인쇄물까지.<br>아뜰리에웹은 브랜드의 다양한 디자인을 하나의 흐름으로 연결합니다.', 'ロゴとブランドアイデンティティから、ウェブサイト、詳細ページ、マーケティングコンテンツ、印刷物まで。<br>Atelier Webは、ブランドのさまざまなデザインをひとつの流れにつなぎます。', '从标志与品牌识别，到网站、详情页、营销内容与印刷品。<br>Atelier Web 把品牌的多样设计连接成一条流程。', 'De los logos y la identidad de marca a los sitios web, las páginas de producto, el contenido de marketing y los impresos.<br>Atelier Web conecta los distintos diseños de una marca en un solo flujo.', 'Từ logo và nhận diện thương hiệu đến website, trang chi tiết, nội dung marketing và ấn phẩm in.<br>Atelier Web kết nối những thiết kế đa dạng của thương hiệu thành một dòng chảy.'],
    ['svc_view_all', 'View all products', '전체 상품 보기', '全商品を見る', '查看全部商品', 'Ver todos', 'Xem tất cả'],
    ['prod_count', 'products', '개 상품', '点の商品', '件商品', 'productos', 'sản phẩm'],

    /* ---- featured ---- */
    ['feat_title', 'Atelier Web Design Selection', '아뜰리에웹 디자인 셀렉션', 'Atelier Web デザインセレクション', 'Atelier Web 设计精选', 'Selección de diseño de Atelier Web', 'Tuyển chọn thiết kế Atelier Web'],
    ['feat_lede', 'Pick the design you need and check the details and price.', '필요한 디자인을 선택하고, 상세 구성과 가격을 확인해 보세요.', '必要なデザインを選び、内容と価格をご確認ください。', '选择需要的设计，查看具体构成与价格。', 'Elige el diseño que necesitas y revisa el contenido y el precio.', 'Chọn thiết kế bạn cần và xem cấu hình, giá chi tiết.'],

    /* ---- why ---- */
    ['why_kicker', '03 WHY ATELIER WEB', '03 WHY ATELIER WEB', '03 Atelier Webの理由', '03 为什么选择我们', '03 POR QUÉ ATELIER WEB', '03 VÌ SAO ATELIER WEB'],
    ['why_title', 'Thoughtful Design.<br>Reliable Service.', '좋은 디자인,<br>믿을 수 있는 서비스.', '丁寧なデザイン、<br>信頼できるサービス。', '用心的设计，<br>可靠的服务。', 'Diseño cuidado,<br>servicio fiable.', 'Thiết kế chỉn chu,<br>dịch vụ đáng tin cậy.'],
    ['why_lede', 'We combine creative expertise, clear communication, and a transparent process to make every project simple and reliable.', '전문적인 디자인 역량과 명확한 소통, 투명한 작업 과정을 바탕으로 모든 프로젝트를 쉽고 신뢰할 수 있게 진행합니다.', '専門的なデザイン力と明確なコミュニケーション、透明な制作プロセスを土台に、すべてのプロジェクトをわかりやすく、信頼できるかたちで進めます。', '以专业的设计能力、清晰的沟通与透明的工作流程为基础，让每一个项目都简单、可靠地进行。', 'Combinamos oficio creativo, comunicación clara y un proceso transparente para que cada proyecto sea sencillo y fiable.', 'Kết hợp chuyên môn thiết kế, trao đổi rõ ràng và quy trình minh bạch, chúng tôi giúp mọi dự án diễn ra đơn giản và đáng tin cậy.'],
    ['why1_t', 'Transparent Pricing', '투명한 가격 안내', '透明な価格表示', '透明的价格', 'Precios transparentes', 'Giá cả minh bạch'],
    ['why1_d', 'Know exactly what you\'re paying for, with clear pricing and project details before you order.', '주문 전 명확한 가격과 작업 범위를 안내해 추가 비용에 대한 부담 없이 서비스를 선택할 수 있습니다.', 'ご注文前に価格と作業範囲を明確にご案内するため、追加費用の心配なくサービスをお選びいただけます。', '下单前明确告知价格与工作范围，让您无需担心额外费用，安心选择服务。', 'Sabes exactamente qué pagas: precio y detalles del proyecto claros antes de pedir.', 'Trước khi đặt, chúng tôi nêu rõ giá và phạm vi công việc để bạn chọn dịch vụ mà không phải lo về chi phí phát sinh.'],
    ['why2_t', 'Consistent Design, From Start to Finish', '처음부터 끝까지 일관된 디자인', '最初から最後まで一貫したデザイン', '从头到尾一致的设计', 'Diseño coherente de principio a fin', 'Thiết kế nhất quán từ đầu đến cuối'],
    ['why2_d', 'From concept to final delivery, every detail is carefully managed to keep your brand consistent.', '기획부터 최종 납품까지 브랜드의 방향성을 유지하며 모든 디자인을 세심하게 완성합니다.', '企画から最終納品までブランドの方向性を保ち、すべてのデザインを丁寧に仕上げます。', '从策划到最终交付，始终守住品牌方向，细心完成每一项设计。', 'De la planificación a la entrega final, cuidamos cada detalle manteniendo la dirección de tu marca.', 'Từ khâu lên ý tưởng đến khi bàn giao cuối cùng, chúng tôi giữ vững định hướng thương hiệu và hoàn thiện từng chi tiết.'],
    ['why3_t', 'Design Without Borders', '언어의 경계를 넘는 디자인', '言語の境界を越えるデザイン', '跨越语言边界的设计', 'Diseño sin fronteras', 'Thiết kế vượt qua ranh giới ngôn ngữ'],
    ['why3_d', 'Supporting six languages, we help brands communicate with customers across different markets.', '6개 언어를 지원하며 다양한 국가의 고객과 소통할 수 있는 디자인 환경을 제공합니다.', '6言語に対応し、さまざまな国のお客様とコミュニケーションできるデザイン環境を提供します。', '支持 6 种语言，为品牌提供能与各国客户沟通的设计环境。', 'Con seis idiomas, creamos un entorno de diseño que permite a tu marca comunicarse con clientes de distintos mercados.', 'Hỗ trợ 6 ngôn ngữ, chúng tôi tạo môi trường thiết kế để thương hiệu trò chuyện được với khách hàng ở nhiều thị trường.'],
    ['why4_t', 'A Process You Can Trust', '믿고 맡길 수 있는 작업 프로세스', '安心してお任せいただける制作プロセス', '值得信赖的制作流程', 'Un proceso en el que puedes confiar', 'Quy trình bạn có thể yên tâm giao phó'],
    ['why4_d', 'Clear timelines, revision guidelines, and refund policies help you move forward with confidence.', '명확한 작업 일정과 수정 범위, 환불 정책을 사전에 안내하여 안심하고 프로젝트를 진행할 수 있습니다.', '明確なスケジュール、修正範囲、返金ポリシーを事前にご案内し、安心してプロジェクトを進めていただけます。', '提前说明明确的工期、修改范围与退款政策，让您安心推进项目。', 'Te explicamos plazos, alcance de las revisiones y política de reembolso por adelantado, para que avances con tranquilidad.', 'Tiến độ, phạm vi chỉnh sửa và chính sách hoàn tiền được nêu rõ trước, để bạn yên tâm triển khai dự án.'],

    /* ---- portfolio ---- */
    ['folio_kicker', '04 PORTFOLIO', '04 PORTFOLIO', '04 ポートフォリオ', '04 作品集', '04 PORTAFOLIO', '04 DỰ ÁN'],
    ['folio_title', 'From Ideas to<br>Something Beautiful.', '작은 아이디어가<br>멋진 디자인이 되기까지.', 'アイデアから、<br>美しいかたちへ。', '从想法到<br>美好的作品。', 'De la idea a algo<br>bello.', 'Từ ý tưởng đến<br>một thiết kế đẹp.'],
    ['folio_lede', 'From brand identity to digital experience.<br>Explore work shaped by clear purpose and careful detail.', '브랜드 아이덴티티부터 디지털 경험까지.<br>명확한 목적과 세심한 디테일로 완성한 디자인 작업을 만나보세요.', 'ブランドアイデンティティからデジタル体験まで。<br>明確な目的と細やかなディテールで仕上げたデザインをご覧ください。', '从品牌标识到数字体验。<br>看看以明确目的与细致打磨完成的创意作品。', 'De la identidad de marca a la experiencia digital.<br>Explora trabajos con propósito claro y detalle cuidado.', 'Từ nhận diện thương hiệu đến trải nghiệm số.<br>Khám phá những thiết kế với mục đích rõ ràng và chi tiết chỉn chu.'],
    ['folio_feat', 'Featured Projects', 'Featured Projects', '注目のプロジェクト', '精选项目', 'Proyectos destacados', 'Dự án nổi bật'],
    ['folio_explore', 'Explore Our Work', 'Explore Our Work', '制作実績を見る', '浏览我们的作品', 'Explora nuestro trabajo', 'Khám phá tác phẩm'],
    ['folio_open', 'Open the build', '완성 페이지 열기', '完成ページを開く', '打开成品', 'Abrir el sitio', 'Mở trang'],
    ['folio_view', 'View', '크게 보기', '拡大して見る', '查看大图', 'Ver', 'Xem'],
    ['folio_preview', 'Quick preview', '빠른 미리보기', 'クイックプレビュー', '快速预览', 'Vista rápida', 'Xem nhanh'],
    ['folio_more', 'View More', 'View More', 'もっと見る', '查看更多', 'Ver más', 'Xem thêm'],
    ['folio_note', 'Browse our work by category.', '카테고리별로 다양한 작업물을 확인해 보세요.', 'カテゴリ別にさまざまな作品をご覧いただけます。', '按分类浏览多样的作品。', 'Explora nuestros trabajos por categoría.', 'Xem các tác phẩm theo từng danh mục.'],
    ['modal_note', 'A styled preview of the layout. Open the live page for the real, clickable site.', '레이아웃을 재현한 미리보기입니다. 실제로 클릭되는 페이지는 라이브에서 확인하세요.', 'レイアウトを再現したプレビューです。実際に動くページはライブでご確認ください。', '这是版式的样式预览，实际可点击的页面请在线上查看。', 'Vista del diseño. Abre el sitio real para navegar.', 'Bản xem trước bố cục. Mở trang thật để tương tác.'],
    ['modal_eyebrow', 'Inline preview', '인라인 미리보기', 'インラインプレビュー', '内嵌预览', 'Vista previa', 'Xem trước'],

    /* ---- 05 how we work (former pricing + process) ---- */
    ['hww_kicker', '05 HOW WE WORK', '05 HOW WE WORK', '05 仕事の進め方', '05 合作方式', '05 CÓMO TRABAJAMOS', '05 CÁCH CHÚNG TÔI LÀM VIỆC'],
    ['hww_title', 'From the moment you need a design to the moment it is complete.', '디자인이 필요한 순간부터, 완성되는 순간까지.', 'デザインが必要な瞬間から、完成する瞬間まで。', '从需要设计的那一刻，到作品完成的那一刻。', 'Desde el momento en que necesitas un diseño hasta el momento en que está terminado.', 'Từ khoảnh khắc bạn cần một thiết kế đến khi nó hoàn thiện.'],
    ['hww_lede', 'From a single design to a project covering your whole brand. Atelier Web listens closely to your ideas and needs, and stays with you through every step — from planning and production to completion.', '하나의 디자인부터 브랜드 전체를 아우르는 프로젝트까지. 아뜰리에웹은 고객의 아이디어와 필요에 귀 기울이며, 기획부터 제작과 완성까지 모든 과정을 세심하게 함께합니다.', 'ひとつのデザインから、ブランド全体を網羅するプロジェクトまで。Atelier Webはお客様のアイデアとご要望に耳を傾け、企画から制作、完成まで、すべての工程を丁寧に伴走します。', '从单一设计到覆盖整个品牌的项目。Atelier Web 倾听您的想法与需求，从策划到制作与完成，全程用心相伴。', 'Desde un solo diseño hasta un proyecto que abarca toda tu marca. En Atelier Web escuchamos tus ideas y necesidades y te acompañamos en cada etapa, desde la planificación y la producción hasta el acabado final.', 'Từ một thiết kế đơn lẻ đến dự án bao trùm cả thương hiệu. Atelier Web lắng nghe ý tưởng và nhu cầu của bạn, đồng hành tận tâm từ khâu lên kế hoạch, sản xuất đến khi hoàn thiện.'],
    ['hww_c1_t', 'Single Design', '단일 디자인', '単一デザイン', '单一设计', 'Diseño individual', 'Thiết kế đơn lẻ'],
    ['hww_c1_d', 'From the one design you need now down to the smallest detail, we finish it with care.', '지금 필요한 하나의 디자인부터, 작은 디테일까지 세심하게 완성합니다.', 'いま必要なひとつのデザインから、小さなディテールまで丁寧に仕上げます。', '从当下的一个设计到每一处细节，都细致完成。', 'Del diseño que necesitas ahora hasta el último detalle, lo terminamos con cuidado.', 'Từ một thiết kế bạn cần ngay lúc này đến từng chi tiết nhỏ, chúng tôi hoàn thiện chỉn chu.'],
    ['hww_c1_b', 'Browse designs', '디자인 상품 보기', 'デザイン商品を見る', '查看设计商品', 'Ver diseños', 'Xem thiết kế'],
    ['hww_c2_t', 'Brand Projects', '브랜드 프로젝트', 'ブランドプロジェクト', '品牌项目', 'Proyectos de marca', 'Dự án thương hiệu'],
    ['hww_c2_d', 'We bring the many designs your brand needs into one consistent direction.', '브랜드에 필요한 다양한 디자인을 하나의 일관된 방향으로 완성합니다.', 'ブランドに必要なさまざまなデザインを、ひとつの一貫した方向性で仕上げます。', '把品牌所需的多种设计，统一成一个一致的方向。', 'Reunimos los distintos diseños que tu marca necesita en una sola dirección coherente.', 'Đưa những thiết kế khác nhau mà thương hiệu cần về một hướng nhất quán.'],
    ['hww_c2_b', 'Start a project', '프로젝트 문의', 'プロジェクト相談', '项目咨询', 'Consultar proyecto', 'Tư vấn dự án'],
    ['hww_c3_t', 'Custom Design', '맞춤형 디자인', 'カスタムデザイン', '定制设计', 'Diseño a medida', 'Thiết kế theo yêu cầu'],
    ['hww_c3_d', 'We propose the design that best suits the purpose and character of your project.', '프로젝트의 목적과 특성에 맞춰 가장 적합한 디자인을 제안합니다.', 'プロジェクトの目的と特性に合わせて、最適なデザインをご提案します。', '根据项目的目的与特性，提出最合适的设计方案。', 'Proponemos el diseño que mejor se adapta al propósito y al carácter de tu proyecto.', 'Đề xuất thiết kế phù hợp nhất với mục đích và đặc thù của dự án.'],
    ['hww_c3_b', 'Ask for a quote', '맞춤 견적 문의', '見積もり相談', '咨询报价', 'Pedir presupuesto', 'Hỏi báo giá'],
    ['hww_s1_t', 'Choose &amp; Inquire', '선택 및 문의', '選択とお問い合わせ', '选择与咨询', 'Elegir y consultar', 'Chọn và liên hệ'],
    ['hww_s1_d', 'Choose the design service you need, or tell us freely about the project you have in mind.', '필요한 디자인 서비스를 선택하거나 원하는 프로젝트에 대해 자유롭게 문의해 주세요.', '必要なデザインサービスを選ぶか、ご希望のプロジェクトについてお気軽にご相談ください。', '选择您需要的设计服务，或就您想做的项目随时咨询我们。', 'Elige el servicio de diseño que necesitas o cuéntanos con libertad el proyecto que tienes en mente.', 'Chọn dịch vụ thiết kế bạn cần, hoặc thoải mái trao đổi về dự án bạn đang ấp ủ.'],
    ['hww_s2_t', 'Confirm the Scope', '작업 내용 확인', '作業内容の確認', '确认工作内容', 'Confirmar el trabajo', 'Xác nhận nội dung công việc'],
    ['hww_s2_d', 'Based on the materials and requests you send, we define the scope and direction of the work.', '전달해 주신 자료와 요청사항을 바탕으로 작업 범위와 방향을 구체화합니다.', 'お送りいただいた資料とご要望をもとに、作業範囲と方向性を具体化します。', '根据您提供的资料与要求，明确工作范围与方向。', 'A partir de los materiales y las peticiones que nos envíes, concretamos el alcance y la dirección del trabajo.', 'Dựa trên tài liệu và yêu cầu bạn gửi, chúng tôi cụ thể hoá phạm vi và hướng công việc.'],
    ['hww_s3_t', 'Design &amp; Refine', '디자인 제작', 'デザイン制作', '设计制作', 'Diseñar y ajustar', 'Thiết kế và hoàn thiện'],
    ['hww_s3_d', 'We design with your brand direction and purpose in mind, and refine it with your feedback.', '브랜드의 방향성과 목적을 고려해 디자인을 제작하고, 피드백을 반영해 완성도를 높입니다.', 'ブランドの方向性と目的を踏まえてデザインを制作し、フィードバックを反映して完成度を高めます。', '结合品牌的方向与目的进行设计，并吸收您的反馈提升完成度。', 'Diseñamos teniendo en cuenta la dirección y el propósito de tu marca, e incorporamos tus comentarios para elevar el acabado.', 'Thiết kế dựa trên định hướng và mục đích thương hiệu, tiếp thu phản hồi để nâng cao độ hoàn thiện.'],
    ['hww_s4_t', 'Final Delivery', '최종 결과물 전달', '最終納品', '最终交付', 'Entrega final', 'Bàn giao cuối cùng'],
    ['hww_s4_d', 'After a careful final check, we deliver the finished design.', '꼼꼼한 최종 확인을 거쳐 완성된 디자인 결과물을 전달합니다.', '丁寧な最終確認を経て、完成したデザインをお届けします。', '经过细致的最终确认，交付完成的设计成果。', 'Tras una revisión final cuidadosa, entregamos el diseño terminado.', 'Sau bước kiểm tra cuối kỹ lưỡng, chúng tôi bàn giao sản phẩm thiết kế hoàn chỉnh.'],

    /* ---- order steps (labels shown on submit.html / product.html) ---- */
    ['step1_t', 'Choose &amp; price', '상품 선택·견적', '選択と見積もり', '选择与计价', 'Elegir y calcular', 'Chọn và tính giá'],
    ['step1_d', 'Pick the item, set the options and see the exact total before checkout.', '상품을 고르고 옵션을 설정하면 결제 전에 정확한 총액이 보입니다.', '商品を選び、オプションを設定すると決済前に正確な合計が見えます。', '选好商品与选项，结算前即可看到准确总额。', 'Elige el artículo, ajusta opciones y ve el total exacto.', 'Chọn sản phẩm, đặt tuỳ chọn và thấy tổng chính xác.'],
    ['step1_time', '5 minutes', '5분', '5分', '5 分钟', '5 minutos', '5 phút'],
    ['step2_t', 'Order &amp; pay', '주문·결제', '注文と決済', '下单与付款', 'Pedir y pagar', 'Đặt và thanh toán'],
    ['step2_d', 'Place the order; the order number connects payment, materials and production.', '주문을 생성하면 주문번호가 결제·자료·제작을 연결합니다.', '注文すると、注文番号が決済・資料・制作をつなぎます。', '下单后，订单号串联付款、资料与制作。', 'El pedido genera un número que enlaza pago, materiales y producción.', 'Đặt đơn tạo mã nối thanh toán, tài liệu và sản xuất.'],
    ['step2_time', 'Same day', '당일', '当日', '当天', 'Mismo día', 'Trong ngày'],
    ['step3_t', 'Submit materials', '작업 자료 제출', '資料提出', '提交资料', 'Enviar materiales', 'Gửi tài liệu'],
    ['step3_d', 'Send brand information, references and files through the submission form.', '브랜드 정보, 레퍼런스, 파일을 자료 제출 폼으로 보냅니다.', 'ブランド情報、参考資料、ファイルを提出フォームで送ります。', '通过资料提交表发送品牌信息、参考与文件。', 'Envía marca, referencias y archivos por el formulario.', 'Gửi thông tin thương hiệu, tham chiếu và tệp qua form.'],
    ['step3_time', 'Within 3 days', '3일 이내', '3日以内', '3 天内', 'En 3 días', 'Trong 3 ngày'],
    ['step4_t', 'Design &amp; revision', '제작·수정', '制作と修正', '制作与修改', 'Diseño y revisión', 'Thiết kế & sửa'],
    ['step4_d', 'First draft, then one basic revision inside the agreed direction.', '첫 시안을 드리고, 합의된 방향 안에서 기본 수정 1회를 진행합니다.', '初稿をお渡しし、合意した方向の範囲で基本修正1回を行います。', '交付初稿，并在约定方向内进行 1 次基础修改。', 'Primer borrador y una revisión básica en la dirección acordada.', 'Gửi bản nháp và một lần sửa cơ bản theo hướng đã chốt.'],
    ['step4_time', '3–7 days', '3–7일', '3〜7日', '3–7 天', '3–7 días', '3–7 ngày'],
    ['step5_t', 'Delivery', '납품', '納品', '交付', 'Entrega', 'Giao hàng'],
    ['step5_d', 'Final images, source file if selected, and the order archived in My Page.', '최종 이미지와 원본(선택 시), 그리고 마이페이지에 보관된 주문 내역을 드립니다.', '最終画像と元データ（選択時）、マイページに保管された注文履歴をお渡しします。', '交付最终图片与源文件（如选购），订单存档在我的页面。', 'Imágenes finales, archivo fuente si lo elegiste y el pedido archivado.', 'Ảnh cuối, tệp nguồn nếu chọn, và đơn lưu ở Trang của tôi.'],
    ['step5_time', '1 day', '1일', '1日', '1 天', '1 día', '1 ngày'],

    /* ---- faq ---- */
    ['faq_kicker', '06 — FAQ', '06 — FAQ', '06 — FAQ', '06 — FAQ', '06 — FAQ', '06 — FAQ'],
    ['faq_title', 'Find answers to your questions.', '궁금한 점을 확인해 보세요.', 'ご不明な点をご確認ください。', '查看常见疑问的解答。', 'Consulta las respuestas a tus dudas.', 'Xem giải đáp cho những thắc mắc của bạn.'],
    ['faq_lede', 'From design brief to production, revision and delivery — here are the questions we hear most.', '디자인 의뢰부터 제작, 수정, 납품까지 자주 묻는 질문을 모았습니다.', 'デザインのご依頼から制作、修正、納品まで、よくある質問をまとめました。', '从设计委托到制作、修改与交付，我们整理了常见的疑问。', 'Hemos reunido las preguntas más frecuentes, desde el encargo de diseño hasta la producción, las revisiones y la entrega.', 'Từ đặt thiết kế đến sản xuất, chỉnh sửa và bàn giao, chúng tôi đã tổng hợp những câu hỏi thường gặp.'],
    ['q1', '01. Can I order right away without a consultation?', '01. 상담 없이 바로 주문할 수 있나요?', '01. ご相談なしでそのまま注文できますか？', '01. 不咨询可以直接下单吗？', '01. ¿Puedo pedir sin consulta previa?', '01. Có thể đặt hàng ngay mà không cần tư vấn không?'],
    ['a1', 'Yes. Designs with a fixed scope of work and set options per product can be ordered directly from the product page. Projects that need planning or custom production go through a consultation first.', '네. 상품별 작업 범위와 옵션이 정해진 디자인은 상품 페이지에서 바로 주문할 수 있습니다. 별도의 기획이나 맞춤 제작이 필요한 프로젝트는 사전 상담을 통해 진행합니다.', 'はい。商品ごとに作業範囲とオプションが決まっているデザインは、商品ページからそのままご注文いただけます。企画やカスタム制作が必要なプロジェクトは、事前のご相談を経て進めます。', '可以。工作范围与选项已在各商品中确定的设计，可直接在商品页面下单。需要单独策划或定制制作的项目，将通过事前咨询进行。', 'Sí. Los diseños con un alcance de trabajo y unas opciones ya definidos por producto se pueden pedir directamente en la página del producto. Los proyectos que necesitan planificación o producción a medida se realizan mediante una consulta previa.', 'Có. Những thiết kế đã có phạm vi công việc và tùy chọn xác định theo từng sản phẩm có thể đặt ngay trên trang sản phẩm. Các dự án cần lên kế hoạch riêng hoặc sản xuất theo yêu cầu sẽ được thực hiện qua tư vấn trước.'],
    ['q2', '02. How is the design cost set?', '02. 디자인 비용은 어떻게 책정되나요?', '02. デザイン費用はどのように決まりますか？', '02. 设计费用如何确定？', '02. ¿Cómo se determina el precio del diseño?', '02. Chi phí thiết kế được tính như thế nào?'],
    ['a2', 'It depends on the type of design, the scope of work and the options you choose. Base prices are listed on each product page, and custom projects are quoted separately after we review your request.', '디자인 종류와 작업 범위, 선택 옵션에 따라 달라집니다. 기본 가격은 각 상품 페이지에서 확인할 수 있으며, 맞춤 프로젝트는 요청사항을 검토한 후 별도로 안내해 드립니다.', 'デザインの種類、作業範囲、選択オプションによって異なります。基本価格は各商品ページでご確認いただけます。カスタムプロジェクトは、ご要望を確認したうえで別途お見積もりいたします。', '取决于设计类型、工作范围和所选选项。基础价格可在各商品页面查看；定制项目将在审核需求后另行报价。', 'Depende del tipo de diseño, del alcance del trabajo y de las opciones elegidas. El precio base se puede consultar en cada página de producto, y los proyectos a medida se cotizan por separado tras revisar tu solicitud.', 'Tùy thuộc vào loại thiết kế, phạm vi công việc và tùy chọn bạn chọn. Giá cơ bản có thể xem trên từng trang sản phẩm, còn các dự án riêng sẽ được báo giá sau khi xem xét yêu cầu.'],
    ['q3', '03. Can I commission a design without a plan or design materials?', '03. 기획안이나 디자인 자료가 없어도 의뢰할 수 있나요?', '03. 企画書やデザイン資料がなくても依頼できますか？', '03. 没有策划案或设计素材也可以委托吗？', '03. ¿Puedo encargar un diseño sin plan ni materiales?', '03. Không có đề án hay tài liệu thiết kế có thể đặt không?'],
    ['a3', 'Yes. Even without prepared materials, we can identify what is needed through a consultation. If planning and copywriting are required, we let you know whether they are included in the service and what the additional cost is.', '네. 준비된 자료가 없어도 상담을 통해 필요한 작업을 확인할 수 있습니다. 기획과 카피라이팅이 필요한 경우 해당 서비스의 포함 여부 및 추가 비용을 안내해 드립니다.', 'はい。準備された資料がなくても、ご相談を通じて必要な作業を確認いたします。企画やコピーライティングが必要な場合は、サービスに含まれるかどうかと追加費用をご案内いたします。', '可以。即使没有准备好的资料，我们也可以通过咨询确认所需的工作。如需策划与文案撰写，我们会说明该服务是否包含以及额外费用。', 'Sí. Aunque no tengas materiales preparados, podemos identificar lo que se necesita en una consulta. Si hacen falta planificación y redacción, te indicamos si están incluidas en el servicio y cuál sería el coste adicional.', 'Có. Dù chưa có tài liệu chuẩn bị sẵn, chúng tôi vẫn có thể xác định công việc cần làm qua tư vấn. Nếu cần lên kế hoạch và viết nội dung, chúng tôi sẽ thông báo dịch vụ đó có bao gồm hay không và chi phí phát sinh.'],
    ['q4', '04. How many rounds of revisions are included?', '04. 디자인 수정은 몇 회까지 가능한가요?', '04. デザインの修正は何回まで可能ですか？', '04. 设计可以修改几次？', '04. ¿Cuántas revisiones de diseño se incluyen?', '04. Được chỉnh sửa thiết kế bao nhiêu lần?'],
    ['a4', 'Basic design products include one round of revisions. The scope of revisions follows the guidance for each product, and rework in a direction different from the original request or additional revisions may incur an extra cost.', '기본 디자인 상품은 1회의 수정이 포함됩니다. 수정 가능 범위는 상품별 안내를 기준으로 하며, 최초 요청과 다른 방향의 재작업이나 추가 수정은 별도 비용이 발생할 수 있습니다.', '基本デザイン商品には1回の修正が含まれます。修正可能な範囲は商品ごとのご案内に基づきます。最初のご依頼とは異なる方向への作り直しや追加の修正には、別途費用が発生する場合があります。', '基础设计商品包含 1 次修改。可修改范围以各商品的说明为准；与最初需求方向不同的重做或额外修改，可能产生额外费用。', 'Los productos de diseño básico incluyen una revisión. El alcance de las revisiones se rige por la información de cada producto, y una reelaboración en una dirección distinta a la solicitada inicialmente o revisiones adicionales pueden suponer un coste extra.', 'Sản phẩm thiết kế cơ bản bao gồm 1 lần chỉnh sửa. Phạm vi chỉnh sửa theo hướng dẫn của từng sản phẩm; việc làm lại theo hướng khác với yêu cầu ban đầu hoặc chỉnh sửa thêm có thể phát sinh chi phí riêng.'],
    ['q5', '05. What payment methods can I use?', '05. 어떤 결제 방법을 이용할 수 있나요?', '05. どのような支払い方法が使えますか？', '05. 可以使用哪些付款方式？', '05. ¿Qué métodos de pago puedo usar?', '05. Có thể dùng những phương thức thanh toán nào?'],
    ['a5', 'The available payment methods are shown according to the product and the way you order. Custom projects proceed once the quote and payment terms are confirmed.', '이용 가능한 결제 수단은 상품 및 주문 방식에 따라 안내해 드립니다. 맞춤 프로젝트는 견적과 결제 조건을 확정한 후 진행합니다.', 'ご利用いただける支払い方法は、商品およびご注文方法に応じてご案内いたします。カスタムプロジェクトは、お見積もりと支払い条件を確定したうえで進めます。', '可用的付款方式将根据商品和下单方式告知。定制项目在确认报价与付款条件后进行。', 'Los métodos de pago disponibles se indican según el producto y la forma de pedido. Los proyectos a medida se realizan una vez confirmados el presupuesto y las condiciones de pago.', 'Các phương thức thanh toán khả dụng sẽ được thông báo tùy theo sản phẩm và cách đặt hàng. Dự án riêng được thực hiện sau khi xác nhận báo giá và điều kiện thanh toán.'],
    ['q6', '06. How do I send the materials needed for the work?', '06. 작업에 필요한 자료는 어떻게 전달하나요?', '06. 作業に必要な資料はどのように送ればよいですか？', '06. 工作所需的资料如何提交？', '06. ¿Cómo envío los materiales necesarios para el trabajo?', '06. Tôi gửi tài liệu cần cho công việc bằng cách nào?'],
    ['a6', 'We tell you which materials are needed when you place an order or during a consultation. Once you send the materials you have prepared, such as your logo, images, copy and reference designs, we review them and begin production.', '주문 또는 상담 진행 시 필요한 자료를 안내해 드립니다. 로고, 이미지, 문구, 참고 디자인 등 준비된 자료를 전달해 주시면 작업 내용을 확인한 후 제작을 진행합니다.', 'ご注文またはご相談の際に、必要な資料をご案内いたします。ロゴ、画像、文章、参考デザインなど準備された資料をお送りいただければ、内容を確認したうえで制作を進めます。', '在下单或咨询时，我们会告知所需资料。请将标志、图片、文案、参考设计等已准备好的资料发送给我们，我们确认内容后开始制作。', 'Te indicamos qué materiales hacen falta al hacer el pedido o durante la consulta. Cuando nos envíes los materiales preparados —logotipo, imágenes, textos, diseños de referencia—, revisamos el contenido y comenzamos la producción.', 'Chúng tôi sẽ thông báo những tài liệu cần thiết khi bạn đặt hàng hoặc trong buổi tư vấn. Khi bạn gửi các tài liệu đã chuẩn bị như logo, hình ảnh, nội dung, thiết kế tham khảo, chúng tôi xem xét và bắt đầu sản xuất.'],
    ['q7', '07. Can I cancel an order or get a refund?', '07. 주문 취소나 환불이 가능한가요?', '07. 注文のキャンセルや返金は可能ですか？', '07. 可以取消订单或退款吗？', '07. ¿Puedo cancelar el pedido o pedir un reembolso?', '07. Có thể hủy đơn hoặc hoàn tiền không?'],
    ['a7', 'Cancellation and refund eligibility can vary depending on the payment status, the stage of the work and the type of product. For details, please check the guidance for each product and our cancellation and refund policy.', '취소 및 환불 가능 여부는 결제 상태와 작업 진행 단계, 상품 유형에 따라 달라질 수 있습니다. 자세한 내용은 상품별 안내와 취소·환불 정책을 확인해 주세요.', 'キャンセルおよび返金の可否は、決済状況、作業の進行段階、商品の種類によって異なる場合があります。詳しくは商品ごとのご案内とキャンセル・返金ポリシーをご確認ください。', '取消与退款是否可行，可能因付款状态、工作进度和商品类型而异。详情请查看各商品说明及取消·退款政策。', 'La posibilidad de cancelar o reembolsar puede variar según el estado del pago, la fase del trabajo y el tipo de producto. Para más detalles, consulta la información de cada producto y la política de cancelación y reembolso.', 'Việc hủy và hoàn tiền có thể khác nhau tùy theo trạng thái thanh toán, giai đoạn công việc và loại sản phẩm. Vui lòng xem hướng dẫn của từng sản phẩm và chính sách hủy·hoàn tiền để biết chi tiết.'],
    ['q8', '08. Are the original design source files provided?', '08. 디자인 원본 파일도 제공되나요?', '08. デザインの元データも提供されますか？', '08. 会提供设计源文件吗？', '08. ¿Se entregan también los archivos fuente del diseño?', '08. Có cung cấp tệp nguồn thiết kế không?'],
    ['a8', 'Whether the basic delivery files and the source files are provided differs by product. If you need the source files, please check the delivery terms or additional options for that product.', '기본 납품 파일과 원본 파일의 제공 여부는 상품별로 다릅니다. 원본 파일이 필요한 경우 해당 상품의 제공 조건 또는 추가 옵션을 확인해 주세요.', '基本の納品データと元データの提供有無は商品によって異なります。元データが必要な場合は、該当商品の提供条件または追加オプションをご確認ください。', '是否提供基本交付文件和源文件因商品而异。如需源文件，请查看该商品的提供条件或额外选项。', 'La entrega de los archivos básicos y de los archivos fuente varía según el producto. Si necesitas los archivos fuente, consulta las condiciones de entrega o las opciones adicionales de ese producto.', 'Việc cung cấp tệp bàn giao cơ bản và tệp nguồn khác nhau theo từng sản phẩm. Nếu cần tệp nguồn, vui lòng xem điều kiện cung cấp hoặc tùy chọn bổ sung của sản phẩm đó.'],

    /* ---- contact ---- */
    ['contact_kicker', '07 CONTACT', '07 CONTACT', '07 お問い合わせ', '07 联系', '07 CONTACTO', '07 LIÊN HỆ'],
    ['contact_title', 'Tell us what you are making.', '무엇을 만들고 있는지 알려주세요.', '何を作っているか教えてください。', '告诉我们你在做什么。', 'Cuéntanos qué estás creando.', 'Cho chúng tôi biết bạn đang làm gì.'],
    ['contact_lede', 'Send a short brief and we reply with a direction and a fixed quote — usually within one business day.', '짧은 브리프를 보내주시면 방향과 고정 견적을 보통 영업일 하루 안에 회신합니다.', '短いブリーフをお送りいただければ、方向性と確定見積もりを通常1営業日以内に返信します。', '发送简短需求，我们通常在一个工作日内回复方向与确定报价。', 'Envía un breve resumen y respondemos con dirección y precio fijo en un día laborable.', 'Gửi mô tả ngắn, chúng tôi trả lời hướng và giá cố định trong 1 ngày làm việc.'],
    ['contact_email_label', 'Email', '이메일', 'メール', '邮箱', 'Correo', 'Email'],
    ['contact_phone_label', 'Phone', '전화', '電話', '电话', 'Teléfono', 'Điện thoại'],
    ['contact_reply_label', 'Response', '회신', '返信', '回复', 'Respuesta', 'Phản hồi'],
    ['contact_reply', 'Within 1 business day, Mon–Fri', '영업일 1일 이내 (월–금)', '1営業日以内（月〜金）', '一个工作日内（周一至周五）', 'En 1 día laborable (lun–vie)', 'Trong 1 ngày làm việc (T2–T6)'],
    ['contact_scope_1', 'Cafés, clinics, studios and local services', '카페, 클리닉, 스튜디오, 지역 서비스', 'カフェ、クリニック、スタジオ、地域サービス', '咖啡馆、诊所、工作室与本地服务', 'Cafés, clínicas, estudios y servicios', 'Cà phê, phòng khám, studio, dịch vụ'],
    ['contact_scope_2', 'Brands selling in two or more languages', '두 개 이상 언어로 판매하는 브랜드', '2言語以上で販売するブランド', '以两种以上语言销售的品牌', 'Marcas en dos o más idiomas', 'Thương hiệu bán từ 2 ngôn ngữ'],
    ['contact_scope_3', 'Shops that need a detail page this week', '이번 주에 상세페이지가 필요한 쇼핑몰', '今週詳細ページが必要なショップ', '本周就需要详情页的店铺', 'Tiendas que necesitan una página esta semana', 'Shop cần trang chi tiết trong tuần này'],
    ['form_name', 'Name', '이름', 'お名前', '姓名', 'Nombre', 'Họ tên'],
    ['form_email', 'Email', '이메일', 'メール', '邮箱', 'Correo', 'Email'],
    ['form_type', 'Project type', '프로젝트 유형', 'プロジェクト種別', '项目类型', 'Tipo de proyecto', 'Loại dự án'],
    ['form_when', 'Ideal start', '희망 시작 시점', '希望開始時期', '希望开始时间', 'Inicio deseado', 'Thời gian mong muốn'],
    ['form_msg', 'What do you need?', '무엇이 필요하신가요?', 'ご要望は？', '你需要什么？', '¿Qué necesitas?', 'Bạn cần gì?'],
    ['form_ph_name', 'Your name', '성함', 'お名前', '您的姓名', 'Tu nombre', 'Tên của bạn'],
    ['form_ph_email', 'you@company.com', 'you@company.com', 'you@company.com', 'you@company.com', 'tu@empresa.com', 'ban@congty.com'],
    ['form_ph_msg', 'Product, page length, deadline, references…', '상품, 페이지 분량, 일정, 참고 사이트…', '商品、分量、納期、参考サイト…', '商品、页长、工期、参考…', 'Producto, longitud, plazo, referencias…', 'Sản phẩm, độ dài, hạn, tham chiếu…'],
    ['form_submit', 'Send inquiry', '문의 보내기', '送信する', '发送咨询', 'Enviar consulta', 'Gửi yêu cầu'],
    ['form_note', 'Submitting opens your email app prefilled for atelierweb.seoul@gmail.com, and you can copy the brief below.', '보내기를 누르면 atelierweb.seoul@gmail.com 앞으로 메일 작성 창이 열리고, 아래에서 브리프를 복사할 수 있습니다.', '送信を押すと atelierweb.seoul@gmail.com 宛てのメール作成画面が開き、下から内容をコピーできます。', '点击发送会打开发往 atelierweb.seoul@gmail.com 的邮件窗口，也可复制需求。', 'Al enviar se abre tu correo con atelierweb.seoul@gmail.com y puedes copiar el resumen.', 'Gửi sẽ mở email tới atelierweb.seoul@gmail.com và bạn có thể sao chép nội dung.'],
    ['form_success', 'Brief ready — if your mail app did not open, use the direct mail button or Copy brief below.', '문의 내용이 준비됐습니다. 메일 앱이 열리지 않으면 직접 메일 열기 또는 브리프 복사를 눌러 주세요.', '内容を用意しました。メールが開かない場合は、直接送信リンクかコピーをご利用ください。', '内容已准备好。若邮件未打开，请使用直接发信或复制。', 'Resumen listo. Si el correo no abrió, usa el enlace directo o copiar.', 'Nội dung sẵn sàng. Nếu email không mở, dùng nút gửi trực tiếp hoặc sao chép.'],
    ['form_copy', 'Copy brief', '브리프 복사', 'コピー', '复制需求', 'Copiar resumen', 'Sao chép'],
    ['form_mail', 'Open mail app', '직접 메일 열기', 'メールを開く', '直接发邮件', 'Abrir correo', 'Mở email'],
    ['form_consent', 'I agree to the collection and use of my personal information for this inquiry.', '문의 응대를 위한 개인정보 수집·이용에 동의합니다.', 'お問い合わせ対応のための個人情報の収集・利用に同意します。', '我同意为处理咨询而收集和使用个人信息。', 'Acepto la recogida y uso de mis datos para esta consulta.', 'Tôi đồng ý thu thập và sử dụng thông tin cá nhân để xử lý.'],
    ['opt_new', 'New website', '새 웹사이트', '新規サイト', '新网站', 'Sitio nuevo', 'Website mới'],
    ['opt_redesign', 'Redesign', '리디자인', 'リニューアル', '改版', 'Rediseño', 'Làm mới'],
    ['opt_multi', 'Multilingual expansion', '다국어 확장', '多言語展開', '多语言扩展', 'Expansión multilingüe', 'Mở rộng đa ngôn ngữ'],
    ['opt_landing', 'Landing page', '랜딩 페이지', 'ランディングページ', '落地页', 'Landing page', 'Landing page'],
    ['opt_other', 'Design product', '디자인 상품', 'デザイン商品', '设计商品', 'Producto de diseño', 'Sản phẩm thiết kế'],
    ['opt_48h', 'Within 48 hours', '48시간 이내', '48時間以内', '48 小时内', 'En 48 horas', 'Trong 48 giờ'],
    ['opt_week', 'This week', '이번 주', '今週中', '本周', 'Esta semana', 'Tuần này'],
    ['opt_month', 'This month', '이번 달', '今月中', '本月', 'Este mes', 'Tháng này'],
    ['opt_flex', 'Still flexible', '아직 유연함', 'まだ未定', '暂未确定', 'Aún flexible', 'Chưa cố định'],

    /* ---- footer / legal ---- */
    ['foot_tagline', 'Atelier Web is a creative design studio that expresses brand value through design. From branding and websites to digital content and print, we bring every design your brand needs together in one cohesive flow.', '아뜰리에웹은 브랜드의 가치를 디자인으로 표현하는 크리에이티브 디자인 스튜디오입니다. 브랜딩과 웹사이트부터 디지털 콘텐츠, 인쇄물까지 브랜드에 필요한 다양한 디자인을 하나의 흐름으로 완성합니다.', 'Atelier Webは、ブランドの価値をデザインで表現するクリエイティブデザインスタジオです。ブランディングやウェブサイトからデジタルコンテンツ、印刷物まで、ブランドに必要なあらゆるデザインを一つの流れで仕上げます。', 'Atelier Web 是一家以设计诠释品牌价值的创意设计工作室。从品牌塑造、网站建设到数字内容与印刷品，我们将品牌所需的各类设计以统一的脉络完整呈现。', 'Atelier Web es un estudio de diseño creativo que expresa el valor de tu marca a través del diseño. Desde branding y sitios web hasta contenido digital e impresos, integramos todo lo que tu marca necesita en un flujo coherente.', 'Atelier Web là studio thiết kế sáng tạo thể hiện giá trị thương hiệu qua từng thiết kế. Từ nhận diện thương hiệu và website đến nội dung số và ấn phẩm in, chúng tôi kết nối mọi thiết kế thương hiệu cần thành một dòng chảy nhất quán.'],
    ['foot_nav', 'Sections', '섹션', 'セクション', '版块', 'Secciones', 'Mục'],
    ['foot_products', 'Products', '상품', '商品', '商品', 'Productos', 'Sản phẩm'],
    ['foot_contact', 'Contact', '연락', '連絡先', '联系', 'Contacto', 'Liên hệ'],
    ['foot_account', 'Account', '계정', 'アカウント', '账户', 'Cuenta', 'Tài khoản'],
    ['foot_privacy', 'Privacy policy', '개인정보처리방침', 'プライバシーポリシー', '隐私政策', 'Política de privacidad', 'Chính sách riêng tư'],
    ['foot_terms', 'Terms of service', '이용약관', '利用規約', '使用条款', 'Términos de servicio', 'Điều khoản'],
    ['biz_h', 'Business information', '사업자 정보', '事業者情報', '商户信息', 'Datos del negocio', 'Thông tin doanh nghiệp'],
    ['biz_company_l', 'Operator', '상호', '商号', '商户', 'Titular', 'Đơn vị'],
    ['biz_company_v', 'Campusway · brand Atelier Web', '캠퍼스웨이(Campusway) · 브랜드 아틀리에 웹(Atelier Web)', 'Campusway（ブランド：Atelier Web）', 'Campusway（品牌：Atelier Web）', 'Campusway · marca Atelier Web', 'Campusway · thương hiệu Atelier Web'],
    ['biz_ceo_l', 'Representative', '대표자', '代表者', '代表人', 'Representante', 'Đại diện'],
    ['biz_ceo_v', 'Go Eun-ha', '고은하', 'Go Eun-ha', '高恩河', 'Go Eun-ha', 'Go Eun-ha'],
    ['biz_reg_l', 'Business registration no.', '사업자등록번호', '事業者登録番号', '营业执照号', 'N.º de registro', 'Mã số doanh nghiệp'],
    ['biz_privacy_l', 'Privacy officer', '개인정보보호책임자', '個人情報保護責任者', '隐私负责人', 'Responsable de privacidad', 'Phụ trách dữ liệu'],
    ['biz_addr_l', 'Registered address', '사업장 소재지', '所在地', '注册地址', 'Domicilio', 'Địa chỉ'],
    ['biz_email_l', 'Contact', '고객문의', 'お問い合わせ', '联系', 'Contacto', 'Liên hệ'],
    ['biz_tel_l', 'Phone', '전화', '電話', '电话', 'Teléfono', 'Điện thoại'],
    ['biz_mailorder_l', 'Mail-order sales', '통신판매업 신고', '通信販売業の届出', '网络销售备案', 'Venta a distancia', 'Bán hàng online'],
    ['biz_mailorder_v', 'No. 2026-Gyeongbuk Gumi-1017', '제 2026-경북구미-1017 호', '第 2026-慶北亀尾-1017 号', '第 2026-庆北龟尾-1017 号', 'N.º 2026-Gyeongbuk Gumi-1017', 'Số 2026-Gyeongbuk Gumi-1017'],
    ['foot_refund', 'Refunds: 100% before work begins; once design or development has started, settlement is agreed according to the stage reached.', '환불·취소: 작업 착수 전에는 100% 환불 가능하며, 시안·개발 착수 후에는 진행 단계에 따라 협의해 정산합니다.', '返金・キャンセル：着手前は100%返金、デザイン・開発着手後は進行段階に応じて協議のうえ精算します。', '退款与取消：开工前 100% 退款；设计或开发开始后按进度协商结算。', 'Reembolsos: 100% antes de empezar; después se acuerda según la etapa.', 'Hoàn tiền: 100% trước khi bắt đầu; sau đó thoả thuận theo giai đoạn.'],
    ['foot_rights', '© 2026 Atelier Web', '© 2026 Atelier Web', '© 2026 Atelier Web', '© 2026 Atelier Web', '© 2026 Atelier Web', '© 2026 Atelier Web'],
    ['foot_lang', 'Language: EN · KO · JA · ZH · ES · VI', '언어: EN · KO · JA · ZH · ES · VI', '言語: EN · KO · JA · ZH · ES · VI', '语言: EN · KO · JA · ZH · ES · VI', 'Idioma: EN · KO · JA · ZH · ES · VI', 'Ngôn ngữ: EN · KO · JA · ZH · ES · VI'],
    ['legal_privacy_title', 'Privacy policy', '개인정보처리방침', 'プライバシーポリシー', '隐私政策', 'Política de privacidad', 'Chính sách quyền riêng tư'],
    ['legal_terms_title', 'Terms of service', '이용약관', '利用規約', '使用条款', 'Términos del servicio', 'Điều khoản dịch vụ'],
    ['legal_privacy_body', '<h4>1. What we collect</h4><ul><li>Order: name, email, phone number, business or brand name, order details</li><li>Design request: references, brand colours, files you choose to send</li><li>Test stage: stored in your browser storage only, plus the email you send</li></ul><h4>2. Why we collect it</h4><ul><li>To produce the ordered design, contact you about the order and keep the order record</li><li>Not used for advertising or sold to a third party</li></ul><h4>3. How long we keep it</h4><ul><li>Orders and submitted materials: 3 years after delivery, then deleted</li><li>Inquiry emails: 1 year</li></ul><h4>4. Your rights</h4><ul><li>You may request access, correction or deletion at any time by email</li><li>Requests are answered within 10 business days</li></ul><h4>5. Responsible person</h4><ul><li>Go Eun-ha · atelierweb.seoul@gmail.com</li></ul>',
      '<h4>1. 수집하는 정보</h4><ul><li>주문: 이름, 이메일, 연락처, 업체·브랜드명, 주문 내역</li><li>디자인 요청: 레퍼런스, 브랜드 컬러, 제출하신 파일</li><li>테스트 단계: 브라우저 저장소와 보내신 메일에만 보관</li></ul><h4>2. 이용 목적</h4><ul><li>주문된 디자인 제작, 주문 관련 연락, 주문 기록 보관</li><li>광고에 사용하거나 제3자에게 판매하지 않습니다</li></ul><h4>3. 보관 기간</h4><ul><li>주문 및 제출 자료: 납품 후 3년 뒤 삭제</li><li>문의 메일: 1년</li></ul><h4>4. 정보주체의 권리</h4><ul><li>언제든지 이메일로 열람·정정·삭제를 요청할 수 있습니다</li><li>요청은 영업일 10일 이내에 회신합니다</li></ul><h4>5. 책임자</h4><ul><li>고은하 · atelierweb.seoul@gmail.com</li></ul>',
      '<h4>1. 収集する情報</h4><ul><li>注文：氏名、メール、電話番号、事業者・ブランド名、注文内容</li><li>デザイン依頼：参考資料、ブランドカラー、提出ファイル</li><li>テスト段階：ブラウザ保存領域と送信メールのみ</li></ul><h4>2. 利用目的</h4><ul><li>注文デザインの制作、注文に関する連絡、記録の保管</li><li>広告利用や第三者への販売は行いません</li></ul><h4>3. 保管期間</h4><ul><li>注文と提出資料：納品後3年で削除</li><li>お問い合わせメール：1年</li></ul><h4>4. 権利</h4><ul><li>いつでもメールで開示・訂正・削除を請求できます</li><li>10営業日以内に回答します</li></ul><h4>5. 責任者</h4><ul><li>Go Eun-ha · atelierweb.seoul@gmail.com</li></ul>',
      '<h4>1. 我们收集的信息</h4><ul><li>订单：姓名、邮箱、电话、商户或品牌名、订单内容</li><li>设计需求：参考、品牌色、您提交的文件</li><li>测试阶段：仅保存在浏览器存储与您发送的邮件中</li></ul><h4>2. 使用目的</h4><ul><li>制作所订设计、订单联络、保存订单记录</li><li>不用于广告，不出售给第三方</li></ul><h4>3. 保存期限</h4><ul><li>订单与提交资料：交付后 3 年删除</li><li>咨询邮件：1 年</li></ul><h4>4. 您的权利</h4><ul><li>可随时邮件申请查阅、更正或删除</li><li>10 个工作日内回复</li></ul><h4>5. 负责人</h4><ul><li>Go Eun-ha · atelierweb.seoul@gmail.com</li></ul>',
      '<h4>1. Qué recogemos</h4><ul><li>Pedido: nombre, correo, teléfono, marca, detalle del pedido</li><li>Solicitud de diseño: referencias, colores, archivos enviados</li><li>Fase de prueba: solo en el almacenamiento del navegador y el correo</li></ul><h4>2. Para qué</h4><ul><li>Producir el diseño, contactar sobre el pedido y conservar el registro</li><li>No se usa para publicidad ni se vende a terceros</li></ul><h4>3. Cuánto tiempo</h4><ul><li>Pedidos y materiales: 3 años tras la entrega</li><li>Correos de consulta: 1 año</li></ul><h4>4. Tus derechos</h4><ul><li>Puedes pedir acceso, corrección o supresión por correo</li><li>Respondemos en 10 días laborables</li></ul><h4>5. Responsable</h4><ul><li>Go Eun-ha · atelierweb.seoul@gmail.com</li></ul>',
      '<h4>1. Thông tin thu thập</h4><ul><li>Đơn hàng: tên, email, điện thoại, thương hiệu, nội dung đơn</li><li>Yêu cầu thiết kế: tham chiếu, màu thương hiệu, tệp gửi kèm</li><li>Giai đoạn thử: chỉ trong bộ nhớ trình duyệt và email</li></ul><h4>2. Mục đích</h4><ul><li>Thiết kế theo đơn, liên hệ về đơn, lưu hồ sơ</li><li>Không dùng quảng cáo, không bán cho bên thứ ba</li></ul><h4>3. Thời gian lưu</h4><ul><li>Đơn và tài liệu: 3 năm sau giao</li><li>Email tư vấn: 1 năm</li></ul><h4>4. Quyền của bạn</h4><ul><li>Có thể yêu cầu xem, sửa, xoá qua email</li><li>Phản hồi trong 10 ngày làm việc</li></ul><h4>5. Phụ trách</h4><ul><li>Go Eun-ha · atelierweb.seoul@gmail.com</li></ul>'],
    ['legal_terms_body', '<h4>1. Service</h4><ul><li>Atelier Web produces design goods and websites to the scope shown on each product page.</li><li>Fixed-price items are ordered with the options selected at checkout.</li></ul><h4>2. Payment</h4><ul><li>Prices are supply price plus 10% VAT unless stated otherwise.</li><li>Current checkout is a test-order mode: no card is charged. Real payment is connected with PayApp in phase two.</li></ul><h4>3. Production and revision</h4><ul><li>Production begins once payment and required materials are in.</li><li>One basic revision is included inside the confirmed direction; full re-planning is quoted separately.</li></ul><h4>4. Refund and cancellation</h4><ul><li>100% refund before work begins.</li><li>After work begins, settlement follows the stage reached.</li></ul><h4>5. Copyright</h4><ul><li>On final payment, the right to use the delivered design transfers to the client.</li><li>Source files transfer only when the source option is purchased.</li></ul>',
      '<h4>1. 서비스</h4><ul><li>Atelier Web은 상품 페이지에 표시된 범위대로 디자인물과 웹사이트를 제작합니다.</li><li>단가 확정 상품은 결제 화면에서 선택한 옵션으로 주문됩니다.</li></ul><h4>2. 결제</h4><ul><li>별도 표기가 없으면 가격은 공급가에 부가세 10%를 더한 금액입니다.</li><li>현재 결제는 테스트 주문 모드로 실제 카드 청구가 없습니다. 실결제는 2차에서 페이앱으로 연결됩니다.</li></ul><h4>3. 제작과 수정</h4><ul><li>결제와 필요 자료가 확인된 시점부터 제작을 시작합니다.</li><li>확정된 방향 안에서 기본 수정 1회가 포함되며, 전면 재기획은 별도 견적입니다.</li></ul><h4>4. 환불·취소</h4><ul><li>작업 착수 전에는 100% 환불됩니다.</li><li>착수 후에는 진행 단계에 따라 정산합니다.</li></ul><h4>5. 저작권</h4><ul><li>최종 대금 결제 시 납품된 디자인의 사용 권리가 고객에게 이전됩니다.</li><li>원본 파일은 원본 옵션을 구매한 경우에만 이전됩니다.</li></ul>',
      '<h4>1. サービス</h4><ul><li>Atelier Webは商品ページに示された範囲でデザインとサイトを制作します。</li><li>単価確定商品は決済画面で選んだオプションで注文されます。</li></ul><h4>2. 決済</h4><ul><li>別段の記載がない限り、価格は供給価格に10％の税を加えた額です。</li><li>現在の決済はテスト注文モードで、実際の請求はありません。実決済は第2段階でPayAppにより接続します。</li></ul><h4>3. 制作と修正</h4><ul><li>決済と必要資料の確認後に制作を開始します。</li><li>確定した方向の範囲で基本修正1回を含み、全面的な再企画は別途見積もりです。</li></ul><h4>4. 返金・キャンセル</h4><ul><li>着手前は100％返金します。</li><li>着手後は進行段階に応じて精算します。</li></ul><h4>5. 著作権</h4><ul><li>最終決済により、納品デザインの利用権はお客様に移転します。</li><li>元データは元データオプション購入時のみ移転します。</li></ul>',
      '<h4>1. 服务</h4><ul><li>Atelier Web 按商品页面所示范围制作设计与网站。</li><li>定价商品按结算页面所选选项下单。</li></ul><h4>2. 付款</h4><ul><li>除另有说明，价格为供应价加 10% 增值税。</li><li>当前为测试下单模式，不会实际扣款。真实支付将在第二阶段通过 PayApp 接入。</li></ul><h4>3. 制作与修改</h4><ul><li>确认付款与所需资料后开始制作。</li><li>含一次约定方向内的基础修改，全面重做另行报价。</li></ul><h4>4. 退款与取消</h4><ul><li>开工前 100% 退款。</li><li>开工后按进度结算。</li></ul><h4>5. 著作权</h4><ul><li>付清全款后，交付设计的使用权转移给客户。</li><li>源文件仅在购买源文件选项时转移。</li></ul>',
      '<h4>1. Servicio</h4><ul><li>Atelier Web produce diseños y sitios en el alcance indicado en cada página.</li><li>Los artículos con precio se piden con las opciones del pago.</li></ul><h4>2. Pago</h4><ul><li>Los precios son precio base más 10% de IVA salvo indicación.</li><li>El pago actual es modo de prueba: no se cobra. El pago real se conecta con PayApp en la fase dos.</li></ul><h4>3. Producción y revisión</h4><ul><li>La producción empieza con el pago y los materiales.</li><li>Incluye una revisión básica; replanificar se cotiza aparte.</li></ul><h4>4. Reembolso</h4><ul><li>100% antes de empezar; después, según la etapa.</li></ul><h4>5. Derechos</h4><ul><li>Al pagar, el derecho de uso pasa al cliente.</li><li>Los archivos fuente solo con la opción de fuente.</li></ul>',
      '<h4>1. Dịch vụ</h4><ul><li>Atelier Web sản xuất thiết kế và website theo phạm vi ghi trên trang sản phẩm.</li><li>Sản phẩm có giá được đặt theo tuỳ chọn ở bước thanh toán.</li></ul><h4>2. Thanh toán</h4><ul><li>Giá là giá gốc cộng VAT 10% trừ khi có ghi khác.</li><li>Hiện là chế độ đơn thử, không thu thẻ. Thanh toán thật kết nối PayApp ở giai đoạn 2.</li></ul><h4>3. Sản xuất và sửa</h4><ul><li>Bắt đầu khi đã thanh toán và có tài liệu.</li><li>Gồm một lần sửa cơ bản; làm lại toàn bộ tính riêng.</li></ul><h4>4. Hoàn tiền</h4><ul><li>100% trước khi bắt đầu; sau đó theo giai đoạn.</li></ul><h4>5. Bản quyền</h4><ul><li>Thanh toán xong, quyền sử dụng chuyển cho khách.</li><li>Tệp nguồn chỉ khi mua tuỳ chọn nguồn.</li></ul>'],
    ['noscript', 'JavaScript is off. Turn it on in Safari or Chrome to use the language switch and the shop.', 'JavaScript가 꺼져 있습니다. Safari나 Chrome에서 켜야 언어 전환과 구매 기능을 사용할 수 있습니다.', 'JavaScriptが無効です。SafariまたはChromeで有効にすると、言語切替と購入機能が使えます。', 'JavaScript 已关闭。请在 Safari 或 Chrome 中开启以使用语言切换与购买功能。', 'JavaScript está desactivado. Actívalo en Safari o Chrome para usar el cambio de idioma y la tienda.', 'JavaScript đang tắt. Bật trong Safari hoặc Chrome để dùng đổi ngôn ngữ và mua hàng.'],

    /* ---- services page ---- */
    ['svc_page_kicker', 'Products & services', '상품 & 서비스', '商品とサービス', '商品与服务', 'Productos y servicios', 'Sản phẩm & dịch vụ'],
    ['svc_page_title', 'Design service<br><em>products.</em>', '디자인 서비스<br><em>상품 목록.</em>', 'デザインサービス<br><em>商品一覧。</em>', '设计服务<br><em>商品列表。</em>', 'Productos de<br><em>diseño.</em>', 'Sản phẩm<br><em>dịch vụ thiết kế.</em>'],
    ['svc_page_lede', 'Every item we sell, in one list. Priced items can be bought online; the rest are quoted after a short brief — no price is set for you without asking.', '판매하는 모든 상품을 한 목록에 정리했습니다. 단가가 있는 상품은 온라인 구매가 가능하고, 나머지는 짧은 브리프 후 견적을 드립니다. 임의 가격은 만들지 않습니다.', '販売中の全商品を1つの一覧に。単価のある商品はオンライン購入でき、それ以外は短いヒアリング後に見積もります。勝手な価格は作りません。', '所有在售商品汇于一页。有定价的可在线购买，其余在简短沟通后报价，不擅自定价。', 'Todos nuestros artículos en una lista. Los que tienen precio se compran online; el resto se cotiza.', 'Toàn bộ sản phẩm trong một danh sách. Có giá thì mua online; còn lại báo giá.'],
    ['filter_all', 'All products', '전체 상품', '全商品', '全部商品', 'Todos', 'Tất cả'],
    ['badge_buy', 'Buy online', '온라인 구매', 'オンライン購入', '在线购买', 'Compra online', 'Mua online'],
    ['badge_quote', 'Quote request', '견적 문의', '見積もり依頼', '索取报价', 'Pedir presupuesto', 'Yêu cầu báo giá'],
    ['price_quote', 'Quote request', '견적 문의', '見積もり依頼', '索取报价', 'A pedir presupuesto', 'Yêu cầu báo giá'],
    ['price_from', 'from', '부터', '〜', '起', 'desde', 'từ'],
    ['price_vat', 'VAT included', '부가세 포함', '税込', '含增值税', 'IVA incluido', 'gồm VAT'],
    ['price_vat_add', 'VAT excluded', '부가세 별도', '税別', '不含税', 'IVA aparte', 'chưa VAT'],
    ['prod_view', 'View details', '상품 상세보기', '商品詳細を見る', '查看商品详情', 'Ver el producto', 'Xem chi tiết'],
    ['svc_side_note', 'Categories follow the same six groups used in the catalogue, so a new product only needs one data entry.', '카테고리는 카탈로그와 동일한 6개 그룹입니다. 새 상품은 데이터 한 줄만 추가하면 목록·상세·주문에 함께 나타납니다.', 'カテゴリはカタログと同じ6グループ。新商品はデータ1行の追加で一覧・詳細・注文に反映されます。', '分类与目录的六个组一致，新商品只需增加一条数据即可出现在列表、详情与订单中。', 'Las categorías son los seis grupos del catálogo: un producto nuevo solo necesita una entrada de datos.', 'Nhóm giống catalogue: sản phẩm mới chỉ cần một dòng dữ liệu.'],

    /* ---- product detail ---- */
    ['pd_options', 'Options', '옵션 선택', 'オプション', '选项', 'Opciones', 'Tuỳ chọn'],
    ['pd_qty', 'Quantity', '수량', '数量', '数量', 'Cantidad', 'Số lượng'],
    ['pd_supply', 'Supply price', '공급가', '供給価格', '供应价', 'Precio base', 'Giá gốc'],
    ['pd_vat_line', 'VAT (10%)', '부가세 (10%)', '消費税（10%）', '增值税（10%）', 'IVA (10%)', 'VAT (10%)'],
    ['pd_total', 'Total', '총 결제 금액', '合計金額', '合计金额', 'Total', 'Tổng cộng'],
    ['pd_buy', 'Buy now', '구매하기', '購入する', '立即购买', 'Comprar', 'Mua ngay'],
    ['pd_add_cart', 'Add to cart', '장바구니', 'カートに入れる', '加入购物车', 'Al carrito', 'Thêm vào giỏ'],
    ['pd_ask', 'Request a quote', '견적 문의하기', '見積もりを依頼', '索取报价', 'Pedir presupuesto', 'Yêu cầu báo giá'],
    ['pd_tab_info', 'Details', '상세정보', '詳細情報', '详细信息', 'Detalles', 'Chi tiết'],
    ['pd_tab_process', 'Process', '진행절차', '進行手順', '进行流程', 'Proceso', 'Quy trình'],
    ['pd_tab_notes', 'Notes', '유의사항', '注意事項', '注意事项', 'Notas', 'Lưu ý'],
    ['pd_tab_faq', 'FAQ', 'FAQ', 'FAQ', '常见问题', 'FAQ', 'FAQ'],
    ['pd_includes', 'What is included', '기본 제공 사항', '基本提供内容', '基本包含内容', 'Qué incluye', 'Bao gồm'],
    ['pd_revision', 'Basic revision scope', '기본 수정 범위', '基本修正の範囲', '基础修改范围', 'Alcance de la revisión', 'Phạm vi sửa cơ bản'],
    ['pd_price_note', 'All amounts are calculated as supply price + 10% VAT. The total shown is the amount you would pay. Local currency amounts are converted at the live exchange rate for reference only; payment is made in KRW.', '모든 금액은 공급가 + 부가세 10%로 계산됩니다. 표시된 총액이 결제 금액입니다.', 'すべて供給価格＋10％の税で計算されます。表示の合計が支払額です。現地通貨の金額はリアルタイムの為替レートによる参考表示で、実際のお支払いはKRW（韓国ウォン）で行われます。', '所有金额按供应价 + 10% 增值税计算，显示总额即应付金额。当地货币金额按实时汇率折算，仅供参考；实际付款以韩元（KRW）结算。', 'Todo se calcula como precio base + 10% IVA. El total mostrado es lo que pagarías. Los importes en moneda local se convierten al tipo de cambio en tiempo real solo como referencia; el pago se realiza en KRW.', 'Mọi số tiền là giá gốc + VAT 10%. Tổng hiển thị là số phải trả. Số tiền theo tiền địa phương được quy đổi theo tỷ giá thời gian thực để tham khảo; thanh toán thực tế bằng KRW.'],
    ['pd_quote_note', 'This item has no fixed price. Send a short brief and we reply with a written quote — the price is never invented on the page.', '이 상품은 확정 단가가 없습니다. 짧은 브리프를 보내주시면 서면 견적을 드립니다. 페이지에 임의 가격을 표시하지 않습니다.', 'この商品に確定単価はありません。短いブリーフをお送りいただければ書面で見積もります。ページに勝手な価格は表示しません。', '该商品没有固定价格。发送简短需求，我们以书面报价回复，不会在页面擅自标价。', 'Este artículo no tiene precio fijo. Envía un resumen y respondemos con presupuesto escrito.', 'Sản phẩm không có giá cố định. Gửi mô tả ngắn, chúng tôi báo giá bằng văn bản.'],
    ['pd_cat_label', 'Category', '카테고리', 'カテゴリ', '分类', 'Categoría', 'Nhóm'],
    ['pd_purchase', 'How to order', '구매 방식', '購入方法', '购买方式', 'Cómo pedir', 'Cách đặt'],
    ['pd_options_label', 'Options', '옵션', 'オプション', '选项', 'Opciones', 'Tuỳ chọn'],
    ['pd_turnaround', 'Production time', '제작 기간', '制作期間', '制作周期', 'Plazo de producción', 'Thời gian sản xuất'],
    ['pd_related', 'Related items', '같은 카테고리 상품', '同カテゴリの商品', '同类商品', 'Artículos relacionados', 'Sản phẩm cùng nhóm'],
    ['pd_sticky_total', 'Total', '총액', '合計', '总额', 'Total', 'Tổng'],
    ['pd_plan_note', 'Planning included covers content structure and copywriting. Without it, you send the plan, copy and photos.', '기획 포함은 콘텐츠 구성과 카피라이팅을 포함합니다. 미포함이면 기획안·원고·사진을 고객이 제출합니다.', '企画込みは構成とコピーを含みます。なしの場合は企画書・原稿・写真をご提出ください。', '含策划包括内容结构与文案；不含时由客户提策划、文案与照片。', 'Con planificación: estructura y textos. Sin ella, envías plan, textos y fotos.', 'Có kế hoạch: cấu trúc và nội dung. Không: bạn gửi kế hoạch, nội dung, ảnh.'],
    ['pd_source_note', 'Source file is charged once per product, not per page length.', '원본 파일은 페이지 길이와 무관하게 상품 1개당 1회 청구됩니다.', '元データは長さに関係なく商品1点につき1回の課金です。', '源文件按每件商品计一次，与页长无关。', 'El archivo fuente se cobra una vez por producto.', 'Tệp nguồn tính một lần mỗi sản phẩm.'],
    ['pd_no_options', 'This item is produced after a short quotation. Use the button below to send your brief — no option calculator is shown because no unit price has been set.', '이 상품은 견적 후 제작합니다. 아래 버튼으로 브리프를 보내주세요. 단가가 확정되지 않아 옵션 계산기는 제공하지 않습니다.', 'この商品は見積もり後に制作します。下のボタンからご依頼ください。単価未定のため計算機は表示しません。', '该商品报价后制作。请用下方按钮发送需求。因单价未定，不提供计算器。', 'Este artículo se produce tras presupuesto. Usa el botón para enviar tu resumen; no hay calculadora porque no hay precio unitario.', 'Sản phẩm làm sau khi báo giá. Dùng nút bên dưới để gửi mô tả; không có máy tính vì chưa có đơn giá.'],

    ['pd_artwork_note', 'The price shown is the design artwork fee. Printing and delivery are charged separately — we send a separate quote before printing, based on Sungwon Adpia.', '표시 금액은 인쇄용 디자인 원고비입니다. 인쇄·배송비는 별도이며, 성원애드피아 기준으로 인쇄 전 별도 견적을 안내해 드립니다.', '表示金額は印刷用デザインデータ代です。印刷・配送料は別途で、Sungwon Adpia基準の見積もりを印刷前にお伝えします。', '显示金额为印刷用设计稿费用。印刷与配送费另计，印刷前我们会以 Sungwon Adpia 为基准另行报价。', 'El importe mostrado es la tarifa del arte de diseño. La impresión y el envío se cobran aparte: enviamos un presupuesto separado antes de imprimir, con Sungwon Adpia como referencia.', 'Số tiền hiển thị là phí thiết kế (file in). Phí in và vận chuyển tính riêng — chúng tôi gửi báo giá riêng trước khi in, theo chuẩn Sungwon Adpia.'],
    ['pd_print_pay_note', 'Pay by credit card online, or after a quote by tax invoice and bank transfer. Physical print orders cannot be prepaid by bank transfer on this site.', '결제는 온라인 신용카드 결제 또는 견적 상담 후 세금계산서 발행·계좌이체로 진행할 수 있습니다. 실물 인쇄물은 사이트 내 무통장 선지급 결제를 지원하지 않습니다.', 'お支払いはオンラインのクレジットカード決済、またはお見積もり相談後の請求書発行・銀行振込で承ります。実物の印刷物は、サイト内での前払い振込には対応していません。', '可选择在线信用卡付款，或咨询报价后开具税务发票并银行转账。实物印刷品不支持在站内以无折存款方式预付。', 'Puedes pagar con tarjeta online o, tras el presupuesto, con factura y transferencia. Los impresos físicos no admiten prepago por transferencia en la web.', 'Thanh toán bằng thẻ tín dụng trực tuyến, hoặc sau khi tư vấn báo giá thì xuất hóa đơn và chuyển khoản. Ấn phẩm in không hỗ trợ trả trước bằng chuyển khoản trên website.'],
    ['pd_intangible_pay_note', 'Pay by credit card, by bank transfer on this site, or after a quote by bank transfer with a tax invoice.', '결제는 신용카드, 사이트 내 계좌이체·무통장 입금, 견적 상담 후 계좌이체(세금계산서 발행 가능)로 진행할 수 있습니다.', 'お支払いはクレジットカード、サイト内の銀行振込、またはお見積もり相談後の銀行振込（請求書発行可）からお選びいただけます。', '可选择信用卡、站内银行转账，或咨询报价后银行转账（可开具税务发票）。', 'Puedes pagar con tarjeta, por transferencia en la web o, tras el presupuesto, por transferencia con factura.', 'Thanh toán bằng thẻ tín dụng, chuyển khoản ngay trên website, hoặc sau tư vấn báo giá thì chuyển khoản kèm hóa đơn.'],
    ['pd_quote_pay_note', 'After the quote you can pay by credit card, or by tax invoice and bank transfer.', '견적 상담 후 신용카드 결제 또는 세금계산서 발행·계좌이체로 진행할 수 있습니다.', 'お見積もり後、クレジットカード決済または請求書発行・銀行振込でお進みいただけます。', '报价后可用信用卡付款，或开具税务发票并银行转账。', 'Tras el presupuesto puedes pagar con tarjeta o con factura y transferencia.', 'Sau khi báo giá, bạn có thể trả bằng thẻ tín dụng hoặc xuất hóa đơn và chuyển khoản.'],

    /* ---- cart / order ---- */
    ['order_kicker', 'Cart', '장바구니', 'カート', '购物车', 'Carrito', 'Giỏ hàng'],
    ['order_title', 'Cart &amp; <em>test order.</em>', '장바구니 &amp; <em>테스트 주문.</em>', 'カート＆<em>テスト注文。</em>', '购物车与<em>测试下单</em>', 'Carrito y <em>pedido de prueba</em>', 'Giỏ hàng và <em>đơn thử</em>'],
    ['order_empty_t', 'Your cart is empty.', '장바구니가 비어 있습니다.', 'カートは空です。', '购物车是空的。', 'Tu carrito está vacío.', 'Giỏ hàng trống.'],
    ['order_empty_p', 'Pick a design item and add it here — the detail page calculator sets the price.', '디자인 상품을 골라 담아 주세요. 상세 페이지 계산기에서 금액이 정해집니다.', 'デザイン商品を選んで追加してください。詳細ページの計算機で金額が決まります。', '挑选设计商品加入购物车，价格由详情页计算器确定。', 'Elige un artículo y añádelo: el calculador de la página fija el precio.', 'Chọn sản phẩm và thêm vào: máy tính ở trang chi tiết đặt giá.'],
    ['order_summary', 'Order summary', '주문 요약', '注文概要', '订单摘要', 'Resumen del pedido', 'Tóm tắt đơn'],
    ['sum_items', 'Items', '상품', '商品', '商品', 'Artículos', 'Sản phẩm'],
    ['sum_supply', 'Supply price', '공급가', '供給価格', '供应价', 'Precio base', 'Giá gốc'],
    ['sum_vat', 'VAT (10%)', '부가세 (10%)', '消費税（10%）', '增值税（10%）', 'IVA (10%)', 'VAT (10%)'],
    ['sum_total', 'Total', '총 결제 금액', '合計金額', '合计金额', 'Total', 'Tổng cộng'],
    ['order_checkout', 'Continue to test order', '테스트 주문으로 진행', 'テスト注文へ', '前往测试下单', 'Continuar al pedido', 'Tiếp tục đặt đơn'],
    ['order_test_flag', 'TEST MODE', '테스트 모드', 'テストモード', '测试模式', 'MODO PRUEBA', 'CHẾ ĐỘ THỬ'],
    ['order_test_text', 'This first build runs test orders only. No card is charged and no payment leaves the browser. Real payment is connected in phase two with PayApp and server-side verification.', '이번 1차 구축은 테스트 주문만 동작합니다. 카드 청구도, 외부 결제도 발생하지 않습니다. 실결제는 2차에서 페이앱과 서버 검증으로 연결됩니다.', 'この第1段階はテスト注文のみです。カード請求も外部決済も発生しません。実決済は第2段階でPayAppとサーバー検証により接続します。', '本阶段仅支持测试下单，不会扣款，也不会对外支付。真实支付将在第二阶段通过 PayApp 与服务器校验接入。', 'Esta primera versión solo permite pedidos de prueba. No se cobra ni sale ningún pago del navegador. El pago real llega en la fase dos.', 'Bản đầu chỉ chạy đơn thử. Không trừ thẻ, không thanh toán ra ngoài. Thanh toán thật ở giai đoạn 2.'],
    ['order_contact_h', 'Contact for this order', '주문자 정보', '注文者情報', '下单人信息', 'Datos del pedido', 'Thông tin đơn'],
    ['order_name', 'Name', '이름', 'お名前', '姓名', 'Nombre', 'Họ tên'],
    ['order_email', 'Email', '이메일', 'メール', '邮箱', 'Correo', 'Email'],
    ['order_phone', 'Phone', '연락처', '電話番号', '电话', 'Teléfono', 'Điện thoại'],
    ['order_consent', 'I agree to the collection and use of personal information described in the privacy policy.', '개인정보처리방침에 따른 개인정보 수집·이용에 동의합니다.', 'プライバシーポリシーに基づく個人情報の収集・利用に同意します。', '我同意按隐私政策收集和使用个人信息。', 'Acepto la recogida y uso de datos descritos en la política.', 'Tôi đồng ý thu thập và sử dụng dữ liệu theo chính sách.'],
    ['order_place', 'Place test order', '테스트 주문 생성', 'テスト注文を作成', '创建测试订单', 'Crear pedido de prueba', 'Tạo đơn thử'],
    ['order_remove', 'Remove', '삭제', '削除', '删除', 'Quitar', 'Xoá'],
    ['order_qty_label', 'Qty', '수량', '数量', '数量', 'Cant.', 'SL'],
    ['order_next_note', 'After the order you will be sent to the materials form with the order number attached.', '주문이 생성되면 주문번호가 붙은 자료 제출 화면으로 이동합니다.', '注文後、注文番号付きの資料提出画面へ移動します。', '下单后将跳转到附带订单号的资料提交页。', 'Tras el pedido irás al formulario de materiales con el número de pedido.', 'Sau khi đặt, bạn sẽ sang form tài liệu kèm mã đơn.'],

    ['pay_h', 'Payment method', '결제 수단', 'お支払い方法', '付款方式', 'Forma de pago', 'Phương thức thanh toán'],
    ['pay_sub', 'An order made only of intangible design services can be paid by card or by bank transfer.', '무형 디자인 상품만 담긴 주문은 신용카드와 계좌이체·무통장 입금을 모두 선택할 수 있습니다.', '無形のデザインのみのご注文は、カード決済と銀行振込のどちらもお選びいただけます。', '仅含无形设计服务的订单可选择信用卡或银行转账。', 'Los pedidos solo con servicios de diseño intangible admiten tarjeta o transferencia bancaria.', 'Đơn chỉ gồm dịch vụ thiết kế vô hình có thể trả bằng thẻ hoặc chuyển khoản.'],
    ['pay_card', 'Credit card', '신용카드 결제', 'クレジットカード', '信用卡', 'Tarjeta de crédito', 'Thẻ tín dụng'],
    ['pay_transfer', 'Bank transfer', '계좌이체·무통장 입금', '銀行振込', '银行转账·无折存款', 'Transferencia bancaria', 'Chuyển khoản ngân hàng'],
    ['pay_transfer_note', 'If you choose bank transfer, we send the account details after the order.', '계좌이체·무통장 입금을 선택하시면 주문 후 입금 계좌를 안내해 드립니다.', '銀行振込をお選びの場合、ご注文後に振込先をご案内します。', '选择银行转账后，我们会在下单后告知汇款账户。', 'Si eliges transferencia, te enviamos la cuenta tras el pedido.', 'Nếu chọn chuyển khoản, chúng tôi gửi số tài khoản sau khi đặt đơn.'],
    ['pay_print_only', 'Orders that include physical print items can only be paid by card online. For bank transfer or a tax invoice, please use the quote consultation.', '실물 인쇄물이 포함된 주문은 온라인 카드 결제만 지원되며, 계좌이체·세금계산서 진행은 견적 상담을 이용해 주세요.', '実物の印刷物を含むご注文はオンラインのカード決済のみです。銀行振込・請求書でのお支払いはお見積もり相談をご利用ください。', '含实物印刷品的订单仅支持在线信用卡付款；银行转账或税务发票请通过报价咨询办理。', 'Los pedidos con impresos físicos solo admiten pago con tarjeta online. Para transferencia o factura, usa la consulta de presupuesto.', 'Đơn có ấn phẩm in chỉ thanh toán bằng thẻ trực tuyến. Cần chuyển khoản hoặc hóa đơn, vui lòng dùng tư vấn báo giá.'],
    ['sum_pay', 'Payment', '결제 수단', 'お支払い', '付款方式', 'Pago', 'Thanh toán'],

    /* ---- submit ---- */
    ['sub_kicker', 'Project submission', '작업 자료 제출', '資料提出', '提交资料', 'Entrega de materiales', 'Gửi tài liệu'],
    ['sub_title', 'Send the materials <em>for your order.</em>', '주문에 필요한 <em>작업 자료를 보내주세요.</em>', 'ご注文の<em>資料をお送りください。</em>', '发送订单所需的<em>工作资料</em>', 'Envía los materiales <em>de tu pedido.</em>', 'Gửi tài liệu <em>cho đơn của bạn.</em>'],
    ['sub_lede', 'Everything you send is tied to the order number. Payment, materials and production status are tracked separately, so you can always see which step is waiting on you.', '보내주신 자료는 주문번호에 연결됩니다. 결제·자료 제출·작업 상태를 따로 관리하므로 지금 어느 단계에서 기다리는지 항상 확인할 수 있습니다.', 'お送りいただいた資料は注文番号に紐づきます。決済・提出・作業状況を別々に管理するため、どの段階で待っているか常に分かります。', '提交内容与订单号绑定。付款、资料与制作状态分别管理，随时可见当前等待环节。', 'Todo lo enviado se vincula al pedido. Pago, materiales y producción se siguen por separado.', 'Mọi tài liệu gắn với mã đơn. Thanh toán, tài liệu và sản xuất theo dõi riêng.'],
    ['sub_pick_h', 'Select your order', '주문 선택', '注文を選択', '选择订单', 'Selecciona tu pedido', 'Chọn đơn'],
    ['sub_pick_empty', 'No order found in this browser. Place a test order first, then come back.', '이 브라우저에 주문이 없습니다. 먼저 테스트 주문을 만든 뒤 다시 와 주세요.', 'このブラウザに注文がありません。先にテスト注文を作成してください。', '此浏览器中没有订单。请先创建测试订单。', 'No hay pedidos en este navegador. Crea uno primero.', 'Không có đơn trong trình duyệt này. Hãy tạo đơn thử trước.'],
    ['sub_pick_go', 'Go to products', '상품 보러 가기', '商品へ', '去看商品', 'Ir a productos', 'Xem sản phẩm'],
    ['sub_basic_h', 'Basic information', '기본 정보', '基本情報', '基本信息', 'Información básica', 'Thông tin cơ bản'],
    ['sub_basic_sub', 'Who we are producing for and where the item is sold today.', '누구를 위해 만들고, 지금 어디에서 판매 중인지 알려 주세요.', '誰のために作り、現在どこで販売しているかを教えてください。', '请告知为谁制作，以及目前在何处销售。', 'Para quién producimos y dónde se vende hoy.', 'Làm cho ai và hiện bán ở đâu.'],
    ['f_company', 'Business / brand name', '업체명 / 브랜드명', '事業者名／ブランド名', '商户名 / 品牌名', 'Empresa / marca', 'Tên shop / thương hiệu'],
    ['f_manager', 'Contact name', '담당자명', '担当者名', '联系人', 'Persona de contacto', 'Người phụ trách'],
    ['f_phone', 'Phone', '연락처', '電話番号', '电话', 'Teléfono', 'Điện thoại'],
    ['f_email', 'Email', '이메일', 'メール', '邮箱', 'Correo', 'Email'],
    ['f_product', 'Product', '상품명', '商品名', '商品名', 'Producto', 'Sản phẩm'],
    ['f_saleslink', 'Current sales link', '기존 판매 링크', '既存の販売URL', '现有销售链接', 'Enlace de venta actual', 'Link bán hiện tại'],
    ['sub_design_h', 'Design requests', '디자인 요청사항', 'デザインのご要望', '设计需求', 'Peticiones de diseño', 'Yêu cầu thiết kế'],
    ['sub_design_sub', 'The more concrete, the fewer revisions later.', '구체적일수록 수정이 줄어듭니다.', '具体的なほど修正が減ります。', '越具体，后续修改越少。', 'Cuanto más concreto, menos revisiones.', 'Càng cụ thể càng ít sửa.'],
    ['f_style', 'Preferred style', '원하는 디자인 스타일', '希望するデザイン', '希望的设计风格', 'Estilo deseado', 'Phong cách mong muốn'],
    ['f_style_ph', 'Clean and minimal, warm and editorial, bold and promotional…', '깔끔하고 미니멀하게, 따뜻한 에디토리얼, 강한 프로모션 톤…', 'クリーンでミニマル、温かいエディトリアル、強いプロモーション調…', '干净极简、温暖编辑风、强促销风…', 'Limpio y minimal, cálido editorial, promocional fuerte…', 'Tối giản, biên tập ấm, khuyến mãi mạnh…'],
    ['f_color', 'Brand colours', '브랜드 컬러', 'ブランドカラー', '品牌色', 'Colores de marca', 'Màu thương hiệu'],
    ['f_color_ph', 'HEX codes, or describe the tone', 'HEX 코드 또는 색감 설명', 'HEXコードまたは色の説明', 'HEX 代码或色调描述', 'Códigos HEX o describe el tono', 'Mã HEX hoặc mô tả tông'],
    ['f_ref', 'Reference URLs', '레퍼런스 URL', '参考URL', '参考链接', 'URL de referencia', 'URL tham chiếu'],
    ['f_feature', 'Features to emphasise', '강조할 상품 특징', '強調する商品特徴', '需强调的商品特点', 'Características a destacar', 'Đặc điểm cần nhấn'],
    ['f_extra', 'Anything else', '추가 요청사항', 'その他のご要望', '其他要求', 'Otros comentarios', 'Yêu cầu khác'],
    ['sub_files_h', 'File upload', '파일 업로드', 'ファイルアップロード', '文件上传', 'Subir archivos', 'Tải tệp lên'],
    ['sub_files_sub', 'Allowed: JPG, PNG, WEBP, GIF, PDF, AI, PSD, ZIP · up to 20 MB per file. Files are checked before the form is accepted.', '허용: JPG, PNG, WEBP, GIF, PDF, AI, PSD, ZIP · 파일당 20MB까지. 접수 전에 형식과 용량을 검사합니다.', '許可：JPG、PNG、WEBP、GIF、PDF、AI、PSD、ZIP・1ファイル20MBまで。受付前に形式と容量を確認します。', '允许：JPG、PNG、WEBP、GIF、PDF、AI、PSD、ZIP，单个不超过 20MB。受理前校验格式与大小。', 'Permitido: JPG, PNG, WEBP, GIF, PDF, AI, PSD, ZIP · hasta 20 MB por archivo.', 'Cho phép: JPG, PNG, WEBP, GIF, PDF, AI, PSD, ZIP · tối đa 20MB/tệp.'],
    ['file_product_img', 'Product images', '상품 이미지', '商品画像', '商品图片', 'Imágenes del producto', 'Ảnh sản phẩm'],
    ['file_logo', 'Brand logo', '브랜드 로고', 'ブランドロゴ', '品牌标志', 'Logotipo', 'Logo thương hiệu'],
    ['file_copy', 'Detail page copy', '상세페이지 원고', '詳細ページ原稿', '详情页文案', 'Textos de la página', 'Nội dung trang'],
    ['file_plan', 'Planning document', '기획안', '企画書', '策划案', 'Documento de plan', 'Tài liệu kế hoạch'],
    ['file_ref', 'Reference images', '레퍼런스 이미지', '参考画像', '参考图片', 'Imágenes de referencia', 'Ảnh tham chiếu'],
    ['file_etc', 'Other working files', '기타 작업 파일', 'その他作業ファイル', '其他工作文件', 'Otros archivos', 'Tệp khác'],
    ['file_none', 'No file selected', '선택된 파일 없음', 'ファイル未選択', '未选择文件', 'Sin archivo', 'Chưa chọn tệp'],
    ['file_choose', 'Choose file', '파일 선택', 'ファイル選択', '选择文件', 'Elegir archivo', 'Chọn tệp'],
    ['file_replace', 'Change file', '다른 파일', '変更', '更换文件', 'Cambiar', 'Đổi tệp'],
    ['err_file_type', 'This file type is not allowed. Use JPG, PNG, WEBP, GIF, PDF, AI, PSD or ZIP.', '허용되지 않는 형식입니다. JPG, PNG, WEBP, GIF, PDF, AI, PSD, ZIP만 가능합니다.', '許可されていない形式です。JPG、PNG、WEBP、GIF、PDF、AI、PSD、ZIPのみ可能です。', '不支持该格式。请使用 JPG、PNG、WEBP、GIF、PDF、AI、PSD 或 ZIP。', 'Formato no permitido. Usa JPG, PNG, WEBP, GIF, PDF, AI, PSD o ZIP.', 'Định dạng không cho phép. Dùng JPG, PNG, WEBP, GIF, PDF, AI, PSD hoặc ZIP.'],
    ['err_file_size', 'This file is over 20 MB. Compress it or send a download link in the notes.', '파일이 20MB를 넘습니다. 용량을 줄이거나 다운로드 링크를 요청사항에 적어 주세요.', 'ファイルが20MBを超えています。圧縮するか、ダウンロードリンクをご記入ください。', '文件超过 20MB。请压缩或在备注中提供下载链接。', 'El archivo supera 20 MB. Comprímelo o deja un enlace.', 'Tệp vượt 20MB. Hãy nén hoặc gửi link tải.'],
    ['err_required', 'Please fill this in.', '필수 입력입니다.', '必須項目です。', '请填写此项。', 'Obligatorio.', 'Bắt buộc.'],
    ['err_email', 'Check the email address.', '이메일 형식을 확인해 주세요.', 'メール形式をご確認ください。', '请检查邮箱格式。', 'Revisa el correo.', 'Kiểm tra email.'],
    ['err_consent', 'Please agree to the personal information notice.', '개인정보 수집·이용에 동의해 주세요.', '個人情報の収集・利用に同意してください。', '请同意个人信息收集与使用。', 'Acepta el aviso de privacidad.', 'Hãy đồng ý điều khoản dữ liệu.'],
    ['err_order', 'Select the order this submission belongs to.', '제출할 주문을 선택해 주세요.', '提出先の注文を選択してください。', '请选择对应订单。', 'Selecciona el pedido.', 'Chọn đơn tương ứng.'],
    ['sub_privacy_h', 'Personal information', '개인정보 수집·이용 안내', '個人情報の収集・利用', '个人信息说明', 'Información personal', 'Thông tin cá nhân'],
    ['sub_privacy_body', 'Items: business/brand name, contact name, phone, email, order details, submitted files. Purpose: design production, order contact, record keeping. Retention: 3 years after delivery. You may refuse consent; in that case the order cannot be processed. In this first stage files stay in your browser and in the email you send.', '수집 항목: 업체·브랜드명, 담당자명, 연락처, 이메일, 주문 내역, 제출 파일. 이용 목적: 디자인 제작, 주문 관련 연락, 기록 보관. 보관 기간: 납품 후 3년. 동의를 거부할 수 있으며, 이 경우 주문 처리가 제한됩니다. 1차 단계에서 파일은 브라우저와 보내신 메일에 보관됩니다.', '収集項目：事業者・ブランド名、担当者名、電話、メール、注文内容、提出ファイル。利用目的：制作、注文連絡、記録保管。保管期間：納品後3年。同意は拒否できますが、その場合注文処理が制限されます。第1段階ではファイルはブラウザと送信メールに保管されます。', '收集项目：商户或品牌名、联系人、电话、邮箱、订单内容、提交文件。目的：设计制作、订单联络、记录保存。保存期限：交付后 3 年。可拒绝同意，但订单将无法处理。第一阶段文件保存在浏览器与您发送的邮件中。', 'Datos: marca, contacto, teléfono, correo, pedido y archivos. Fin: producción, contacto y registro. Conservación: 3 años. Puedes rechazar; entonces no se puede procesar.', 'Thu thập: thương hiệu, người liên hệ, điện thoại, email, đơn hàng, tệp. Mục đích: sản xuất, liên hệ, lưu hồ sơ. Lưu 3 năm. Có thể từ chối, khi đó không xử lý đơn.'],
    ['sub_consent', 'I agree to the collection and use of personal information above.', '위 개인정보 수집·이용에 동의합니다.', '上記の個人情報の収集・利用に同意します。', '我同意上述个人信息的收集与使用。', 'Acepto la recogida y uso de datos arriba.', 'Tôi đồng ý thu thập và sử dụng dữ liệu trên.'],
    ['sub_submit', 'Submit materials', '자료 제출하기', '資料を提出する', '提交资料', 'Enviar materiales', 'Gửi tài liệu'],
    ['sub_success_msg', 'Your project materials have been received. We will review them and let you know the production schedule.', '작업 자료가 정상적으로 접수되었습니다. 제출하신 자료를 검토한 후 제작 일정을 안내해 드리겠습니다.', '作業資料を正常に受け付けました。ご提出内容を確認のうえ、制作スケジュールをご案内します。', '工作资料已正常接收。我们将在审核后告知制作日程。', 'Hemos recibido los materiales. Los revisaremos y te informaremos del calendario.', 'Đã nhận tài liệu. Chúng tôi sẽ xem xét và thông báo lịch sản xuất.'],
    ['sub_done_h', 'Materials received', '자료 접수 완료', '資料受付完了', '资料已接收', 'Materiales recibidos', 'Đã nhận tài liệu'],
    ['sub_mail_hint', 'Static hosting cannot receive files. Send the same summary by email so nothing is missing — the order number is already in the subject.', '정적 호스팅은 파일을 받을 수 없습니다. 같은 요약을 메일로 보내 주시면 누락이 없습니다. 제목에 주문번호가 들어갑니다.', '静的ホスティングはファイルを受け取れません。同じ要約をメールでお送りください。件名に注文番号が入ります。', '静态托管无法接收文件。请将同一摘要邮件发出，标题已带订单号，避免遗漏。', 'El hosting estático no recibe archivos. Envía el mismo resumen por correo; el número de pedido va en el asunto.', 'Hosting tĩnh không nhận tệp. Hãy gửi email cùng nội dung; mã đơn có trong tiêu đề.'],
    ['sub_copy', 'Copy summary', '요약 복사', '要約をコピー', '复制摘要', 'Copiar resumen', 'Sao chép tóm tắt'],
    ['sub_mail', 'Open mail with summary', '메일로 보내기', 'メールで送る', '用邮件发送', 'Enviar por correo', 'Gửi bằng email'],
    ['sub_view_order', 'View in My page', '마이페이지에서 보기', 'マイページで見る', '在我的页面查看', 'Ver en Mi página', 'Xem ở Trang của tôi'],
    ['sub_another', 'Submit for another order', '다른 주문 자료 제출', '別の注文を提出', '提交其他订单', 'Enviar otro pedido', 'Gửi cho đơn khác'],

    /* ---- my page ---- */
    ['my_kicker', 'My page', '마이페이지', 'マイページ', '我的页面', 'Mi página', 'Trang của tôi'],
    ['my_title', 'Orders and <em>progress.</em>', '주문과 <em>진행 상태.</em>', '注文と<em>進捗。</em>', '订单与<em>进度</em>', 'Pedidos y <em>avance</em>', 'Đơn hàng và <em>tiến độ</em>'],
    ['my_lede', 'Every order keeps its payment, materials and production status separately, so you can see exactly which step is waiting.', '모든 주문은 결제·자료·제작 상태를 따로 보관합니다. 지금 어느 단계에서 기다리는지 정확히 보입니다.', '各注文は決済・資料・制作状況を別々に保持します。どの段階で待っているかが分かります。', '每笔订单分别保存付款、资料与制作状态，可清楚看到当前等待环节。', 'Cada pedido guarda pago, materiales y producción por separado.', 'Mỗi đơn lưu riêng thanh toán, tài liệu và sản xuất.'],
    ['my_static_note', 'Phase one runs on GitHub Pages static hosting. Orders and materials are kept in this browser’s local storage for testing. Phase two moves them to Supabase (database, storage, auth) with PayApp server verification.', '1차는 GitHub Pages 정적 호스팅 기반입니다. 주문과 자료는 테스트 목적으로 이 브라우저의 로컬 저장소에 보관됩니다. 2차에서 Supabase(DB·스토리지·인증)와 페이앱 서버 검증으로 이전합니다.', '第1段階はGitHub Pagesの静的ホスティングです。注文と資料はテスト用にこのブラウザのローカル保存領域に保管されます。第2段階でSupabase（DB・ストレージ・認証）とPayAppのサーバー検証へ移行します。', '第一阶段基于 GitHub Pages 静态托管。订单与资料为测试目的保存在此浏览器本地存储。第二阶段迁移至 Supabase（数据库、存储、认证）与 PayApp 服务器校验。', 'La fase uno usa GitHub Pages. Pedidos y materiales se guardan en el almacenamiento local del navegador para pruebas. La fase dos pasa a Supabase y PayApp.', 'Giai đoạn 1 dùng GitHub Pages. Đơn và tài liệu lưu trong bộ nhớ trình duyệt để thử. Giai đoạn 2 chuyển sang Supabase và PayApp.'],
    ['my_orders', 'Orders', '주문 내역', '注文履歴', '订单记录', 'Pedidos', 'Đơn hàng'],
    ['my_sample', 'SAMPLE', '샘플', 'サンプル', '示例', 'MUESTRA', 'MẪU'],
    ['my_empty_t', 'No orders yet.', '아직 주문이 없습니다.', 'まだ注文はありません。', '还没有订单。', 'Aún no hay pedidos.', 'Chưa có đơn.'],
    ['my_empty_p', 'Start with a detail page — options and VAT are calculated before checkout.', '상세페이지부터 시작해 보세요. 결제 전에 옵션과 부가세가 계산됩니다.', '詳細ページから始めてみてください。決済前にオプションと税が計算されます。', '从详情页开始吧，结算前会计算选项与增值税。', 'Empieza con una página de producto: opciones e IVA antes de pagar.', 'Bắt đầu với trang chi tiết: tuỳ chọn và VAT tính trước khi trả.'],
    ['my_paid', 'Payment', '결제', '決済', '付款', 'Pago', 'Thanh toán'],
    ['my_submission', 'Materials', '자료', '資料', '资料', 'Materiales', 'Tài liệu'],
    ['my_work', 'Production', '작업', '作業', '制作', 'Producción', 'Sản xuất'],
    ['my_files', 'Submitted files', '제출한 파일', '提出ファイル', '已提交文件', 'Archivos enviados', 'Tệp đã gửi'],
    ['my_no_files', 'No materials submitted yet', '아직 제출한 자료가 없습니다', '資料は未提出です', '尚未提交资料', 'Sin materiales aún', 'Chưa gửi tài liệu'],
    ['my_draft_area', 'Draft review &amp; delivery', '시안 확인·수정·납품', '初稿確認・修正・納品', '初稿、修改与交付', 'Borrador, revisión y entrega', 'Bản nháp, sửa và giao'],
    ['my_request_rev', 'Request a revision', '수정 요청', '修正を依頼', '申请修改', 'Pedir revisión', 'Yêu cầu sửa'],
    ['my_confirm_draft', 'Approve the draft', '시안 확정', '初稿を承認', '确认初稿', 'Aprobar borrador', 'Duyệt bản nháp'],
    ['my_download', 'Download final files', '최종 파일 받기', '最終ファイル', '下载最终文件', 'Descargar finales', 'Tải tệp cuối'],
    ['my_submit_link', 'Submit materials', '자료 제출', '資料提出', '提交资料', 'Enviar materiales', 'Gửi tài liệu'],
    ['my_new_order', 'New order', '새 주문', '新規注文', '新订单', 'Nuevo pedido', 'Đơn mới'],
    ['my_clear', 'Clear test data', '테스트 데이터 초기화', 'テストデータ初期化', '清除测试数据', 'Borrar datos de prueba', 'Xoá dữ liệu thử'],
    ['my_rev_prompt', 'What should be changed?', '어떤 부분을 수정할까요?', 'どこを修正しますか？', '需要修改什么？', '¿Qué cambiamos?', 'Cần sửa gì?'],
    ['my_rev_saved', 'Revision request recorded on this order (test).', '이 주문에 수정 요청을 기록했습니다(테스트).', 'この注文に修正依頼を記録しました（テスト）。', '已在此订单记录修改请求（测试）。', 'Solicitud de revisión registrada (prueba).', 'Đã ghi yêu cầu sửa (thử).'],
    ['my_draft_ok', 'Draft approved. Production moves to revision and delivery.', '시안을 확정했습니다. 수정·납품 단계로 넘어갑니다.', '初稿を承認しました。修正・納品へ進みます。', '已确认初稿，进入修改与交付阶段。', 'Borrador aprobado. Pasamos a revisión y entrega.', 'Đã duyệt bản nháp. Chuyển sang sửa và giao.'],

    /* ---- admin ---- */
    ['ad_kicker', 'Admin', '관리자', '管理', '管理', 'Admin', 'Quản trị'],
    ['ad_title', 'Catalogue and <em>orders.</em>', '카탈로그와 <em>주문 관리.</em>', 'カタログと<em>注文管理。</em>', '目录与<em>订单管理</em>', 'Catálogo y <em>pedidos</em>', 'Danh mục và <em>đơn hàng</em>'],
    ['ad_lede', 'A demonstration console for the first stage: catalogue structure, orders and the three statuses. Nothing here is server-side yet.', '1차 단계의 데모 콘솔입니다. 카탈로그 구조, 주문, 세 가지 상태를 다룹니다. 아직 서버 기능은 없습니다.', '第1段階のデモコンソールです。カタログ構造、注文、3つの状態を扱います。サーバー機能はまだありません。', '第一阶段演示控制台：目录结构、订单与三种状态。尚无服务器功能。', 'Consola de demostración de la fase uno: catálogo, pedidos y los tres estados. Aún sin servidor.', 'Bảng điều khiển demo giai đoạn 1: danh mục, đơn hàng và ba trạng thái. Chưa có server.'],
    ['ad_gate_t', 'Admin access', '관리자 인증', '管理者認証', '管理员验证', 'Acceso admin', 'Truy cập quản trị'],
    ['ad_gate_p', 'This gate is a front-end demo. It hides the console from casual visitors, not from anyone who reads the JavaScript. Real administrator authentication is part of phase two.', '이 인증은 프론트엔드 데모입니다. 일반 방문자에게서 콘솔을 가릴 뿐, 코드를 읽는 사람까지 막지는 못합니다. 실제 관리자 인증은 2차 범위입니다.', 'この認証はフロントエンドのデモです。一般の訪問者から隠すだけで、コードを読む人までは防げません。実際の管理者認証は第2段階です。', '此为前端演示验证，只对普通访客隐藏控制台，无法阻止阅读代码的人。真实管理员认证属于第二阶段。', 'Esta puerta es una demo de front-end: oculta la consola a visitantes, no a quien lea el código. La autenticación real es de la fase dos.', 'Cổng này là demo front-end: ẩn bảng điều khiển với khách, không chặn người đọc mã. Xác thực thật thuộc giai đoạn 2.'],
    ['ad_pass_label', 'Demo password', '데모 비밀번호', 'デモパスワード', '演示密码', 'Contraseña demo', 'Mật khẩu demo'],
    ['ad_enter', 'Enter console', '콘솔 열기', 'コンソールを開く', '进入控制台', 'Entrar', 'Mở bảng'],
    ['ad_wrong', 'Wrong password.', '비밀번호가 맞지 않습니다.', 'パスワードが違います。', '密码不正确。', 'Contraseña incorrecta.', 'Sai mật khẩu.'],
    ['ad_demo_hint', 'Demo key', '데모 키', 'デモキー', '演示密钥', 'Clave demo', 'Khoá demo'],
    ['ad_note', 'Static hosting, phase one. Orders are read from this browser’s local storage; payments and file storage are not server-verified yet.', '정적 호스팅 1차 단계입니다. 주문은 이 브라우저 로컬 저장소에서 읽습니다. 결제와 파일 저장은 아직 서버 검증 전입니다.', '静的ホスティング第1段階。注文はこのブラウザのローカル保存領域から読みます。決済とファイル保存は未検証です。', '静态托管第一阶段。订单读取自浏览器本地存储，付款与文件存储尚未经服务器校验。', 'Fase uno en hosting estático. Los pedidos se leen del almacenamiento local; pago y archivos aún sin verificar.', 'Giai đoạn 1 hosting tĩnh. Đơn đọc từ bộ nhớ trình duyệt; thanh toán và tệp chưa xác thực server.'],
    ['ad_tab_catalog', 'Catalogue', '카탈로그', 'カタログ', '目录', 'Catálogo', 'Danh mục'],
    ['ad_tab_orders', 'Orders', '주문', '注文', '订单', 'Pedidos', 'Đơn hàng'],
    ['ad_tab_structure', 'Data structure', '데이터 구조', 'データ構造', '数据结构', 'Estructura', 'Cấu trúc dữ liệu'],
    ['ad_col_order', 'Order', '주문번호', '注文番号', '订单号', 'Pedido', 'Mã đơn'],
    ['ad_col_customer', 'Customer', '고객', '顧客', '客户', 'Cliente', 'Khách'],
    ['ad_col_payment', 'Payment', '결제 상태', '決済状態', '付款状态', 'Pago', 'Thanh toán'],
    ['ad_col_submission', 'Materials', '자료 상태', '資料状態', '资料状态', 'Materiales', 'Tài liệu'],
    ['ad_col_work', 'Production', '작업 상태', '作業状態', '制作状态', 'Producción', 'Sản xuất'],
    ['ad_col_amount', 'Amount', '금액', '金額', '金额', 'Importe', 'Số tiền'],
    ['ad_products', 'Products', '상품', '商品', '商品', 'Productos', 'Sản phẩm'],
    ['ad_categories', 'Categories', '카테고리', 'カテゴリ', '分类', 'Categorías', 'Nhóm'],
    ['ad_saved', 'Status updated in this browser (test).', '이 브라우저에서 상태를 변경했습니다(테스트).', 'このブラウザで状態を更新しました（テスト）。', '已在此浏览器更新状态（测试）。', 'Estado actualizado en este navegador (prueba).', 'Đã cập nhật trạng thái (thử).'],
    ['ad_logout', 'Lock console', '콘솔 잠그기', 'コンソールを閉じる', '锁定控制台', 'Bloquear', 'Khoá bảng'],
    ['ad_no_orders', 'No orders in this browser yet.', '이 브라우저에 주문이 없습니다.', 'このブラウザに注文はありません。', '此浏览器暂无订单。', 'Aún no hay pedidos.', 'Chưa có đơn.'],
    ['ad_files', 'Files', '파일', 'ファイル', '文件', 'Archivos', 'Tệp'],
    ['ad_struct_note', 'One entry in catalog.js feeds the list, the detail page, the cart, the order and the admin view. Order records keep paymentStatus, submissionStatus and workStatus apart.', 'catalog.js의 한 항목이 목록·상세·장바구니·주문·관리자 화면에 모두 쓰입니다. 주문 레코드는 paymentStatus, submissionStatus, workStatus를 분리해 보관합니다.', 'catalog.jsの1エントリが一覧・詳細・カート・注文・管理画面に使われます。注文はpaymentStatus、submissionStatus、workStatusを分けて保持します。', 'catalog.js 中的一条数据供列表、详情、购物车、订单与管理界面使用。订单分别保存 paymentStatus、submissionStatus、workStatus。', 'Una entrada de catalog.js alimenta lista, detalle, carrito, pedido y admin. El pedido separa paymentStatus, submissionStatus y workStatus.', 'Một mục trong catalog.js dùng cho danh sách, chi tiết, giỏ, đơn và admin. Đơn lưu riêng paymentStatus, submissionStatus, workStatus.'],

    /* ---- toasts ---- */
    ['toast_added', 'Added to cart.', '장바구니에 담았습니다.', 'カートに追加しました。', '已加入购物车。', 'Añadido al carrito.', 'Đã thêm vào giỏ.'],
    ['toast_removed', 'Removed.', '삭제했습니다.', '削除しました。', '已删除。', 'Eliminado.', 'Đã xoá.'],
    ['toast_copied', 'Copied.', '복사했습니다.', 'コピーしました。', '已复制。', 'Copiado.', 'Đã sao chép.'],
    ['toast_empty_cart', 'Your cart is empty.', '장바구니가 비어 있습니다.', 'カートは空です。', '购物车是空的。', 'El carrito está vacío.', 'Giỏ trống.'],
    ['toast_need_order', 'Select an order first.', '주문을 먼저 선택해 주세요.', '先に注文を選択してください。', '请先选择订单。', 'Selecciona un pedido.', 'Chọn đơn trước.'],
    ['toast_saved', 'Saved in this browser.', '이 브라우저에 저장했습니다.', 'このブラウザに保存しました。', '已保存在此浏览器。', 'Guardado en el navegador.', 'Đã lưu trong trình duyệt.']
  ];

  var DICT = {};
  LANGS.forEach(function (l) { DICT[l] = {}; });
  ROWS.forEach(function (r) {
    for (var i = 0; i < LANGS.length; i++) {
      var v = r[i + 1];
      if (v === undefined || v === null) v = r[1];
      DICT[LANGS[i]][r[0]] = v;
    }
  });

  var current = 'en';
  var listeners = [];

  function detect() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) { q = null; }
    if (q && LANGS.indexOf(q) >= 0) {
      try { localStorage.setItem('aw_lang', q); } catch (e) {}
      return q;
    }
    var stored = null;
    try { stored = localStorage.getItem('aw_lang'); } catch (e) { stored = null; }
    if (stored && LANGS.indexOf(stored) >= 0) return stored;
    return deviceLang();
  }

  /* device language → one of the six, or 'en' for everything else */
  function deviceLang() {
    var prefs = [];
    try {
      if (navigator.languages && navigator.languages.length) prefs = Array.prototype.slice.call(navigator.languages);
    } catch (e) { prefs = []; }
    if (!prefs.length) {
      var one = navigator.language || navigator.userLanguage || '';
      if (one) prefs = [one];
    }
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i] || '').toLowerCase().split('-')[0];
      if (LANGS.indexOf(code) >= 0) return code;
    }
    return 'en';
  }

  function t(key, fallback) {
    var d = DICT[current] || DICT.en;
    if (d[key] !== undefined) return d[key];
    if (DICT.en[key] !== undefined) return DICT.en[key];
    return fallback !== undefined ? fallback : key;
  }

  /* localized value from an object map {en,ko,...} */
  function tv(map, fallbackLang) {
    if (map === null || map === undefined) return '';
    if (typeof map === 'string') return map;
    if (map[current] !== undefined && map[current] !== '') return map[current];
    if (fallbackLang && map[fallbackLang]) return map[fallbackLang];
    if (map.en !== undefined) return map.en;
    var k = Object.keys(map);
    return k.length ? map[k[0]] : '';
  }

  function num(n) { return Number(n || 0).toLocaleString('en-US'); }

  /* ---------------------------------------------------------------- FX
     Every stored amount is KRW. A visitor reading another language sees the
     local currency in front of the won amount: $82 (₩110,000).
     Rates come from a public endpoint (no key, CORS open), cached in
     localStorage for 12 hours; a built-in table covers the first paint and
     any fetch failure, so a price is never left blank. */
  var FX_KEY = 'aw_fx_v1';
  var FX_TTL = 12 * 60 * 60 * 1000;
  var FX_URL = 'https://open.er-api.com/v6/latest/KRW';
  var FX_CUR = { en: 'USD', ja: 'JPY', zh: 'CNY', es: 'EUR', vi: 'VND' };
  /* fallback: units of currency per 1 KRW */
  var FX_FALLBACK = { USD: 0.000745, JPY: 0.1185, CNY: 0.004976, EUR: 0.000679, VND: 19.18 };
  var fxRates = { USD: FX_FALLBACK.USD, JPY: FX_FALLBACK.JPY, CNY: FX_FALLBACK.CNY, EUR: FX_FALLBACK.EUR, VND: FX_FALLBACK.VND };
  var fxMeta = { source: 'fallback', updated: null, at: 0 };
  var fxListeners = [];
  var fxLoading = false;
  var fxStarted = false;

  function fxSnapshot() {
    return {
      base: 'KRW',
      rates: { USD: fxRates.USD, JPY: fxRates.JPY, CNY: fxRates.CNY, EUR: fxRates.EUR, VND: fxRates.VND },
      source: fxMeta.source,
      updated: fxMeta.updated,
      at: fxMeta.at
    };
  }

  function fxApply(obj) {
    if (!obj) return false;
    var ok = false;
    for (var c in FX_FALLBACK) {
      var v = Number(obj[c]);
      if (v > 0 && isFinite(v)) { fxRates[c] = v; ok = true; }
    }
    return ok;
  }

  function fxReadCache() {
    try {
      var raw = localStorage.getItem(FX_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      return (o && o.rates) ? o : null;
    } catch (e) { return null; }
  }

  function fxWriteCache(rates, updated) {
    try {
      localStorage.setItem(FX_KEY, JSON.stringify({ base: 'KRW', rates: rates, ts: Date.now(), updated: updated || null }));
    } catch (e) {}
  }

  function fxNotify() {
    var snap = fxSnapshot();
    fxListeners.forEach(function (fn) { try { fn(snap); } catch (e) {} });
    try { window.dispatchEvent(new CustomEvent('cw:rateupdate', { detail: snap })); } catch (e) {}
  }

  function loadFx() {
    var cache = fxReadCache();
    if (cache) {
      var used = fxApply(cache.rates);
      if (used) fxMeta = { source: 'cache', updated: cache.updated || null, at: cache.ts || 0 };
      if (cache.ts && (Date.now() - cache.ts) < FX_TTL) return;   /* still fresh: no network call */
    }
    if (fxLoading || typeof fetch !== 'function') return;
    fxLoading = true;
    fetch(FX_URL, { mode: 'cors', credentials: 'omit', cache: 'default' }
    ).then(function (r) { return r && r.ok ? r.json() : null; })
     .then(function (d) {
       if (!d || d.result === 'error' || !d.rates) return;
       var next = {};
       var ok = false;
       for (var c in FX_FALLBACK) {
         var v = Number(d.rates[c]);
         if (v > 0 && isFinite(v)) { next[c] = v; ok = true; } else { next[c] = fxRates[c]; }
       }
       if (!ok) return;
       for (var k in next) fxRates[k] = next[k];
       fxMeta = { source: 'live', updated: d.time_last_update_utc || null, at: Date.now() };
       fxWriteCache(next, fxMeta.updated);
       fxNotify();
     })
     .catch(function () { /* keep cache or fallback */ })
     .then(function () { fxLoading = false; });
  }

  /* local amount, rounded the way each currency is read */
  function fxLocal(amountKRW, lang) {
    var cur = FX_CUR[lang || current];
    if (!cur) return null;
    var rate = fxRates[cur];
    if (!(rate > 0)) return null;
    var v = Number(amountKRW || 0) * rate;
    if (cur === 'JPY') v = Math.round(v / 100) * 100;
    else if (cur === 'VND') v = Math.round(v / 1000) * 1000;
    else v = Math.round(v);
    if (v < 0) v = 0;
    switch (cur) {
      case 'USD': return '$' + num(v);
      case 'JPY': return '¥' + num(v);
      case 'CNY': return 'CN¥' + num(v);
      case 'EUR': return '€' + num(v);
      case 'VND': return '₫' + num(v);
    }
    return null;
  }

  /* 110,000원 / $82 (₩110,000) */
  function money(amount, currency) {
    currency = currency || 'KRW';
    if (currency === 'USD') {
      var usd = num(amount);
      return current === 'ko' ? usd + '달러' : '$' + usd;
    }
    if (current === 'ko') return num(amount) + '원';
    var local = Number(amount) ? fxLocal(amount) : null;
    if (!local) return '₩' + num(amount);
    return local + ' (₩' + num(amount) + ')';
  }

  function fromMoney(amount, currency) {
    currency = currency || 'KRW';
    if (currency === 'USD') {
      var usd = num(amount);
      switch (current) {
        case 'ko': return usd + '달러부터';
        case 'ja': return '$' + usd + '〜';
        case 'zh': return 'US$' + usd + ' 起';
        case 'es': return 'desde $' + usd;
        case 'vi': return 'từ $' + usd;
        default: return 'from $' + usd;
      }
    }
    if (current === 'ko') return num(amount) + '원부터';
    var local = fxLocal(amount) || ('₩' + num(amount));
    var won = ' (₩' + num(amount) + ')';
    switch (current) {
      case 'ja': return local + '〜' + won;
      case 'zh': return local + ' 起' + won;
      case 'es': return 'desde ' + local + won;
      case 'vi': return 'từ ' + local + won;
      default: return 'from ' + local + won;
    }
  }

  function apply(root) {
    var scope = root || document;
    var html = HTML_LANG[current] || 'en';
    document.documentElement.lang = html;
    document.documentElement.setAttribute('data-lang', current);

    var nodes = scope.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var val = t(key);
      if (val !== key) nodes[i].innerHTML = val;
    }
    var ph = scope.querySelectorAll('[data-i18n-ph]');
    for (var j = 0; j < ph.length; j++) ph[j].setAttribute('placeholder', t(ph[j].getAttribute('data-i18n-ph')));

    var ar = scope.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ar.length; k++) ar[k].setAttribute('aria-label', t(ar[k].getAttribute('data-i18n-aria')));

    var tt = scope.querySelectorAll('[data-i18n-title]');
    for (var m = 0; m < tt.length; m++) tt[m].setAttribute('title', t(tt[m].getAttribute('data-i18n-title')));

    var ti = scope.querySelectorAll('[data-i18n-content]');
    for (var n = 0; n < ti.length; n++) ti[n].setAttribute('content', t(ti[n].getAttribute('data-i18n-content')));

    var tk = document.body && document.body.getAttribute('data-title-key');
    if (tk) document.title = t(tk, document.title);

    var catEls = scope.querySelectorAll('[data-i18n-cat]');
    for (var q = 0; q < catEls.length; q++) {
      var cid = catEls[q].getAttribute('data-i18n-cat');
      var cobj = (window.CATALOG && window.CATALOG.cat) ? window.CATALOG.cat(cid) : null;
      if (cobj) catEls[q].textContent = tv(cobj.name);
    }

    var langBtns = document.querySelectorAll('[data-lang-set]');
    for (var p = 0; p < langBtns.length; p++) {
      var on = langBtns[p].getAttribute('data-lang-set') === current;
      langBtns[p].classList.toggle('is-on', on);
      langBtns[p].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function setLang(lang, opts) {
    if (LANGS.indexOf(lang) < 0) return;
    current = lang;
    try { localStorage.setItem('aw_lang', lang); } catch (e) {}
    apply();
    listeners.forEach(function (fn) { try { fn(lang); } catch (e) {} });
    try {
      window.dispatchEvent(new CustomEvent('cw:langchange', { detail: { lang: lang } }));
    } catch (e) {}
  }

  function init() {
    current = detect();
    apply();
    listeners.forEach(function (fn) { try { fn(current); } catch (e) {} });
    if (!fxStarted) { fxStarted = true; loadFx(); }
  }

  global.CWI18N = {
    LANGS: LANGS,
    LABEL: LABEL,
    dict: DICT,
    t: t,
    tv: tv,
    money: money,
    fromMoney: fromMoney,
    num: num,
    apply: apply,
    setLang: setLang,
    init: init,
    detect: detect,
    fx: {
      snapshot: fxSnapshot,
      currency: function (lang) { return FX_CUR[lang || current] || null; },
      toLocal: fxLocal,
      refresh: loadFx
    },
    get lang() { return current; },
    onChange: function (fn) { listeners.push(fn); },
    onRateChange: function (fn) { fxListeners.push(fn); }
  };

  /* every [data-lang-set] button switches language */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-lang-set]') : null;
    if (el) { setLang(el.getAttribute('data-lang-set')); }
  });
})(window);
