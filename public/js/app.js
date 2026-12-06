// ============================================================================
// 1. REAL ARCHITECTURAL LAYOUT & ROOM DATABASE (MOPH MUKDAHAN)
// ============================================================================
const BUILDINGS_META = {
    '2F': {
        id: '2F',
        name: 'อาคาร 1 (ตึกหน้า 2 ชั้น สีฟ้า)',
        shortName: 'ตึกหน้า 2 ชั้น (2F)',
        floors: 2,
        centerX: -13.4,
        centerZ: -14.8,
        width: 56.0,
        depth: 24.0,
        rotY: 0,
        color: 0x0284c7
    },
    '4F': {
        id: '4F',
        name: 'อาคาร 2 (ตึกหลัง 4 ชั้น สีขาว-เขียว & OSSC)',
        shortName: 'ตึกหลัง 4 ชั้น (4F)',
        floors: 4,
        centerX: -22.6,
        centerZ: -39.0,
        width: 38.0,
        depth: 16.0,
        rotY: 0,
        color: 0x10b981
    },
    'TTM': {
        id: 'TTM',
        name: 'คลินิกบริการแพทย์แผนไทย @ สสจ.มุกดาหาร',
        shortName: 'คลินิกแพทย์แผนไทย',
        floors: 1,
        centerX: 14.5,
        centerZ: -47.0,
        width: 28.0,
        depth: 17.0,
        rotY: 0,
        color: 0x2563eb
    }
};

let ROOMS_DB = [
    // --- ตึกหน้า 2 ชั้น (2F) ชั้น 1 ---
    {"id":"R211","building":"2F","floor":1,"roomNo":"211","name":"จุดประชาสัมพันธ์ & รับ-ส่งหนังสือราชการ","head":"งานสารบรรณกลาง","phone":"ต่อ 101","type":"service","lx":-7.5,"lz":0,"w":6.8,"d":6.8,"desc":"จุดสอบถามข้อมูลผู้มาติดต่อราชการ รับเรื่องร้องเรียน และงานสารบรรณกลาง ตึกหน้าชั้น 1"},
    {"id":"R212","building":"2F","floor":1,"roomNo":"212","name":"กลุ่มงานบริหารทั่วไป (การเงินและบัญชี)","head":"หัวหน้ากลุ่มงานบริหารทั่วไป","phone":"ต่อ 102","type":"admin","lx":0,"lz":0,"w":6.8,"d":6.8,"desc":"งานการเงิน การบัญชี เบิกจ่ายงบประมาณ และค่าตอบแทนบุคลากร"},
    {"id":"R213","building":"2F","floor":1,"roomNo":"213","name":"งานพัสดุและบริหารสินทรัพย์","head":"งานพัสดุกลาง","phone":"ต่อ 103","type":"admin","lx":7.5,"lz":0,"w":6.8,"d":6.8,"desc":"งานจัดซื้อจัดจ้าง ครุภัณฑ์ และดูแลอาคารสถานที่"},
    {"id":"R214","building":"2F","floor":1,"roomNo":"214","name":"ห้องปฏิบัติการตึกหน้า ปีกซ้าย ชั้น 1","head":"งานสนับสนุนบริหาร","phone":"ต่อ 104","type":"admin","lx":-21,"lz":3,"w":8,"d":8,"desc":"ห้องปฏิบัติงานตึกหน้า ชั้น 1 ปีกซ้าย (214)"},

    // --- ตึกหน้า 2 ชั้น (2F) ชั้น 2 (ห้องผู้บริหาร & เชื่อมสะพานทางเชื่อมชั้น 2) ---
    {"id":"R221","building":"2F","floor":2,"roomNo":"221","name":"ห้องทำงานนายแพทย์สาธารณสุขจังหวัดมุกดาหาร","head":"นพ.ณรงค์ จันทร์แก้ว (นพ.สสจ.มุกดาหาร)","phone":"ต่อ 121","type":"executive","lx":-21,"lz":5,"w":10,"d":10,"desc":"ห้องปฏิบัติราชการ นายแพทย์สาธารณสุขจังหวัดมุกดาหาร (ตึกหน้า ชั้น 2 ปีกซ้าย)"},
    {"id":"R222","building":"2F","floor":2,"roomNo":"222","name":"สำนักงานเลขานุการผู้บริหาร & ห้องรอง นพ.สสจ.","head":"หัวหน้าสำนักงานเลขานุการ","phone":"ต่อ 122","type":"executive","lx":0,"lz":0,"w":6.8,"d":6.8,"desc":"ประสานงานวาระผู้บริหาร และห้องทำงานรองนายแพทย์สาธารณสุขจังหวัด (ตึกหน้า ชั้น 2)"},
    {"id":"R223","building":"2F","floor":2,"roomNo":"223","name":"โถงทางเชื่อมชั้น 2 & ห้องประชุมตึกหน้า","head":"อาคาร 1 (ตึกหน้า ชั้น 2)","phone":"ต่อ 123","type":"meeting","lx":7.5,"lz":0,"w":6.8,"d":6.8,"desc":"โถงทางเดินเชื่อมต่อไปยังตึกหลัง 4 ชั้น และห้องปฏิบัติการตึกหน้าชั้น 2"},

    // --- ตึกหลัง 4 ชั้น (4F) ชั้น 1 (ตามแผนผังชั้น 1: 1A-1E) ---
    {"id":"R411","building":"4F","floor":1,"roomNo":"1A (OSSC)","name":"ห้องประชาสัมพันธ์ & ศูนย์บริการ OSSC (ชั้น 1)","head":"งานประชาสัมพันธ์ / OSSC สสจ.มห","phone":"ต่อ 201","type":"service","lx":-6.2,"lz":3.6,"w":5.8,"d":5.5,"desc":"จุดประชาสัมพันธ์และศูนย์บริการผลิตภัณฑ์สุขภาพเบ็ดเสร็จ (OSSC) ชั้น 1 ตึก 4 ชั้น (1A)"},
    {"id":"R412","building":"4F","floor":1,"roomNo":"1B","name":"บริเวณที่จอดรถ (ชั้น 1)","head":"จุดจอดรถราชการ สสจ.มุกดาหาร","phone":"","type":"service","lx":8.1,"lz":0.5,"w":12,"d":9.8,"desc":"พื้นที่จอดรถตู้ราชการและรถยนต์ชั้น 1 ใต้ถุนตึก 4 ชั้น (1B)"},
    {"id":"R413","building":"4F","floor":1,"roomNo":"1C","name":"ห้องเครื่องไฟฟ้า","head":"งานซ่อมบำรุงอาคารสถานที่","phone":"","type":"admin","lx":-12.3,"lz":-3.9,"w":2.8,"d":3.2,"desc":"ห้องระบบไฟฟ้าหลัก ตึก 4 ชั้น ชั้น 1 (1C)"},
    {"id":"R414","building":"4F","floor":1,"roomNo":"1D","name":"ห้องเก็บของ ชั้น 1","head":"งานพัสดุและอาคารสถานที่","phone":"","type":"admin","lx":-15.3,"lz":-3.9,"w":2.9,"d":3.2,"desc":"ห้องจัดเก็บวัสดุอุปกรณ์ ชั้น 1 ตึก 4 ชั้น (1D)"},
    {"id":"R415","building":"4F","floor":1,"roomNo":"1E","name":"ห้องปั๊มน้ำ","head":"งานซ่อมบำรุงอาคารสถานที่","phone":"","type":"admin","lx":-16.2,"lz":1.5,"w":2.6,"d":2.7,"desc":"ห้องระบบปั๊มน้ำและระบบน้ำดับเพลิง ตึก 4 ชั้น ชั้น 1 (1E)"},

    // --- ตึกหลัง 4 ชั้น (4F) ชั้น 2 (ตามแผนผังชั้น 2: 2A-2I) ---
    {"id":"R421","building":"4F","floor":2,"roomNo":"2A","name":"กลุ่มงานประกันสุขภาพ","head":"หัวหน้ากลุ่มงานประกันสุขภาพ","phone":"ต่อ 202","type":"service","lx":-6.1,"lz":-3.1,"w":4,"d":5.1,"desc":"งานสิทธิหลักประกันสุขภาพแห่งชาติ (บัตรทอง 30 บาท) และกองทุนสุขภาพ (ตึก 4 ชั้น ชั้น 2 ห้อง 2A)"},
    {"id":"R422","building":"4F","floor":2,"roomNo":"2B","name":"กลุ่มงานควบคุมโรคไม่ติดต่อ ยาเสพติดและสุขภาพจิต","head":"หัวหน้ากลุ่มงาน NCDs","phone":"ต่อ 203","type":"academic","lx":-1.8,"lz":-3.1,"w":4.1,"d":5.1,"desc":"งานป้องกันควบคุมโรคไม่ติดต่อ เบาหวาน ความดันโลหิตสูง สุขภาพจิต และยาเสพติด (ตึก 4 ชั้น ชั้น 2 ห้อง 2B)"},
    {"id":"R423","building":"4F","floor":2,"roomNo":"2C","name":"กลุ่มงานพัฒนายุทธศาสตร์สาธารณสุข","head":"หัวหน้ากลุ่มงานพัฒนายุทธศาสตร์ฯ","phone":"ต่อ 204","type":"admin","lx":2.8,"lz":-3.1,"w":4.5,"d":5.1,"desc":"งานแผนงานยุทธศาสตร์สาธารณสุขจังหวัด และติดตามประเมินผล (ตึก 4 ชั้น ชั้น 2 ห้อง 2C)"},
    {"id":"R424","building":"4F","floor":2,"roomNo":"2D","name":"กลุ่มงานคุ้มครองผู้บริโภคและเภสัชสาธารณสุข (OSSC)","head":"หัวหน้ากลุ่มงานคุ้มครองผู้บริโภคฯ","phone":"ต่อ 205","type":"service","lx":10,"lz":-3.1,"w":8.5,"d":5.1,"desc":"ขออนุญาตผลิตภัณฑ์สุขภาพ อย. ต่อใบอนุญาตร้านยา คลินิก และสถานประกอบการเพื่อสุขภาพ (ตึก 4 ชั้น ชั้น 2 ห้อง 2D)"},
    {"id":"R425","building":"4F","floor":2,"roomNo":"2E","name":"ห้องประชุม 6 ภูสระดอกบัว","head":"ห้องประชุมชั้น 2","phone":"ต่อ 206","type":"meeting","lx":15.8,"lz":2,"w":4.2,"d":6.5,"desc":"ห้องประชุมย่อย ภูสระดอกบัว ตึก 4 ชั้น ชั้น 2 (2E)"},
    {"id":"R426","building":"4F","floor":2,"roomNo":"2F","name":"ศูนย์คอมพิวเตอร์","head":"งานเทคโนโลยีสารสนเทศ","phone":"ต่อ 208","type":"digital","lx":11.2,"lz":3.6,"w":4.4,"d":4.5,"desc":"ศูนย์คอมพิวเตอร์และเครือข่ายสารสนเทศ สสจ.มุกดาหาร (ตึก 4 ชั้น ชั้น 2 ห้อง 2F)"},
    {"id":"R427","building":"4F","floor":2,"roomNo":"2G","name":"กลุ่มงานสุขภาพดิจิทัล","head":"หัวหน้ากลุ่มงานสุขภาพดิจิทัล","phone":"ต่อ 207","type":"digital","lx":6.4,"lz":3.6,"w":4.4,"d":4.5,"desc":"งานระบบสารสนเทศและข้อมูลสุขภาพ (HDC) ให้คำปรึกษาด้านเทคโนโลยีสารสนเทศแก่หน่วยบริการ (ตึก 4 ชั้น ชั้น 2 ห้อง 2G)"},
    {"id":"R428","building":"4F","floor":2,"roomNo":"2H","name":"ศูนย์ประสานงานระบบสุขภาพชายแดนและพัฒนาเศรษฐกิจพิเศษ","head":"ศูนย์สุขภาพชายแดน","phone":"ต่อ 209","type":"academic","lx":1.8,"lz":3.6,"w":4.4,"d":4.5,"desc":"งานประสานงานระบบสุขภาพชายแดนและเขตพัฒนาเศรษฐกิจพิเศษ (ตึก 4 ชั้น ชั้น 2 ห้อง 2H)"},
    {"id":"R429","building":"4F","floor":2,"roomNo":"2I","name":"กลุ่มงานทันตสาธารณสุข","head":"หัวหน้ากลุ่มงานทันตสาธารณสุข","phone":"ต่อ 210","type":"service","lx":-4.5,"lz":3.6,"w":5.5,"d":4.5,"desc":"งานส่งเสริมป้องกันและบริการทันตสาธารณสุข (ตึก 4 ชั้น ชั้น 2 ห้อง 2I)"},

    // --- ตึกหลัง 4 ชั้น (4F) ชั้น 3 (ตามแผนผังชั้น 3: 3A-3I) ---
    {"id":"R431","building":"4F","floor":3,"roomNo":"3A","name":"กลุ่มงานส่งเสริมสุขภาพ","head":"หัวหน้ากลุ่มงานส่งเสริมสุขภาพ","phone":"ต่อ 301","type":"academic","lx":-6.1,"lz":-3.1,"w":4,"d":5.1,"desc":"งานอนามัยแม่และเด็ก วัยเรียน วัยทำงาน และคลินิกผู้สูงอายุ (ตึก 4 ชั้น ชั้น 3 ห้อง 3A)"},
    {"id":"R432","building":"4F","floor":3,"roomNo":"3B","name":"กลุ่มงานอนามัยสิ่งแวดล้อมและอาชีวอนามัย","head":"หัวหน้ากลุ่มงานอนามัยสิ่งแวดล้อมฯ","phone":"ต่อ 302","type":"academic","lx":-1.8,"lz":-3.1,"w":4.1,"d":5.1,"desc":"งานสุขาภิบาลอาหารและน้ำ ขยะติดเชื้อ และอาชีวอนามัย (ตึก 4 ชั้น ชั้น 3 ห้อง 3B)"},
    {"id":"R433","building":"4F","floor":3,"roomNo":"3C","name":"กลุ่มงานบริหารทรัพยากรบุคคล","head":"หัวหน้ากลุ่มงานบริหารทรัพยากรบุคคล","phone":"ต่อ 303","type":"admin","lx":2.8,"lz":-3.1,"w":4.5,"d":5.1,"desc":"งานสรรหา บรรจุแต่งตั้ง ทะเบียนประวัติ และพัฒนาบุคลากร HR (ตึก 4 ชั้น ชั้น 3 ห้อง 3C)"},
    {"id":"R434","building":"4F","floor":3,"roomNo":"3D","name":"กลุ่มงานควบคุมโรคติดต่อ (ห้อง 1)","head":"หัวหน้ากลุ่มงานควบคุมโรคติดต่อ","phone":"ต่อ 304","type":"academic","lx":10,"lz":-3.1,"w":5,"d":5.1,"desc":"เฝ้าระวังป้องกันและควบคุมโรคติดต่อ โรคอุบัติใหม่ และงานระบาดวิทยา (ตึก 4 ชั้น ชั้น 3 ห้อง 3D)"},
    {"id":"R435","building":"4F","floor":3,"roomNo":"3E","name":"กลุ่มงานควบคุมโรคติดต่อ (ห้อง 2)","head":"งานควบคุมโรคติดต่อ","phone":"ต่อ 305","type":"academic","lx":15.8,"lz":-2.5,"w":4,"d":4.5,"desc":"ส่วนปฏิบัติการควบคุมโรคติดต่อและสอบสวนโรค (ตึก 4 ชั้น ชั้น 3 ห้อง 3E)"},
    {"id":"R436","building":"4F","floor":3,"roomNo":"3F","name":"กลุ่มงานสุขศึกษาประชาสัมพันธ์ และ To Be Number One","head":"หัวหน้ากลุ่มงานสุขศึกษาประชาสัมพันธ์","phone":"ต่อ 306","type":"academic","lx":15.8,"lz":3.2,"w":4,"d":4.5,"desc":"สื่อสารประชาสัมพันธ์ข้อมูลข่าวสารสุขภาพ มวลชนสัมพันธ์ และโครงการ TO BE NUMBER ONE (ตึก 4 ชั้น ชั้น 3 ห้อง 3F)"},
    {"id":"R437","building":"4F","floor":3,"roomNo":"3G","name":"ศูนย์ไกล่เกลี่ยข้อพิพาท","head":"ศูนย์ไกล่เกลี่ยข้อพิพาท สสจ.มห","phone":"ต่อ 307","type":"service","lx":10.5,"lz":3.6,"w":4.5,"d":4.5,"desc":"ศูนย์รับเรื่องร้องเรียนและไกล่เกลี่ยข้อพิพาทด้านบริการสาธารณสุข (ตึก 4 ชั้น ชั้น 3 ห้อง 3G)"},
    {"id":"R438","building":"4F","floor":3,"roomNo":"3H","name":"กลุ่มงานพัฒนาคุณภาพและรูปแบบบริการ","head":"หัวหน้ากลุ่มงานพัฒนาคุณภาพฯ","phone":"ต่อ 308","type":"academic","lx":4.5,"lz":3.6,"w":5.5,"d":4.5,"desc":"งานพัฒนาคุณภาพบริการ รพ.สต. และมาตรฐานระบบบริการสุขภาพ (ตึก 4 ชั้น ชั้น 3 ห้อง 3H)"},
    {"id":"R439","building":"4F","floor":3,"roomNo":"3I","name":"กลุ่มกฎหมาย","head":"นิติกรชำนาญการ","phone":"ต่อ 309","type":"admin","lx":-3.5,"lz":3.6,"w":6,"d":4.5,"desc":"งานกฎหมายสาธารณสุข คำสั่งทางปกครอง และนิติกรรมสัญญา (ตึก 4 ชั้น ชั้น 3 ห้อง 3I)"},

    // --- ตึกหลัง 4 ชั้น (4F) ชั้น 4 (ตามแผนผังชั้น 4: 4A-4F) ---
    {"id":"R441","building":"4F","floor":4,"roomNo":"441 (4B)","name":"ศูนย์ปฏิบัติการภาวะฉุกเฉิน (EOC)","head":"ศูนย์ EOC สสจ.มุกดาหาร","phone":"ต่อ 402","type":"service","lx":14.5,"lz":0.5,"w":4.5,"d":8.5,"desc":"ศูนย์บัญชาการและติดตามสถานการณ์ภาวะฉุกเฉินทางสาธารณสุข (ตึก 4 ชั้น ชั้น 4 ห้อง 4B)"},
    {"id":"R442","building":"4F","floor":4,"roomNo":"442 (4E)","name":"ห้องคอนโทรล","head":"งานโสตทัศนูปกรณ์","phone":"ต่อ 403","type":"digital","lx":-9.5,"lz":0.5,"w":3.2,"d":2.5,"desc":"ห้องควบคุมระบบเสียง ภาพ และ Video Conference ห้องประชุมวังเทียนเมฆ (ตึก 4 ชั้น ชั้น 4 ห้อง 4E)"},
    {"id":"R443","building":"4F","floor":4,"roomNo":"4A","name":"ห้องประชุมวังเทียนเมฆ","head":"ความจุ 150 ที่นั่ง","phone":"ต่อ 401","type":"meeting","lx":3.5,"lz":-1.5,"w":12,"d":6.5,"desc":"ห้องประชุมใหญ่ประจำสำนักงานสาธารณสุขจังหวัดมุกดาหาร พร้อมระบบ Video Conference (ตึก 4 ชั้น ชั้น 4 ห้อง 4A)"},
    {"id":"R444","building":"4F","floor":4,"roomNo":"4C","name":"ห้องเก็บของ ชั้น 4","head":"งานดูแลห้องประชุม","phone":"","type":"admin","lx":-9.5,"lz":-4.5,"w":3.2,"d":2.5,"desc":"ห้องจัดเก็บอุปกรณ์ห้องประชุม ชั้น 4 ตึก 4 ชั้น (4C)"},
    {"id":"R445","building":"4F","floor":4,"roomNo":"4D","name":"ห้องครัว","head":"งานบริการห้องประชุม","phone":"","type":"service","lx":-9.5,"lz":-2,"w":3.2,"d":2.5,"desc":"ห้องจัดเตรียมอาหารว่างและเครื่องดื่มสำหรับการประชุม (ตึก 4 ชั้น ชั้น 4 ห้อง 4D)"},
    {"id":"R446","building":"4F","floor":4,"roomNo":"4F","name":"ห้องวิทยากร","head":"งานบริการห้องประชุม","phone":"ต่อ 404","type":"meeting","lx":-9.5,"lz":3,"w":3.2,"d":2.5,"desc":"ห้องรับรองวิทยากรและผู้บริหารก่อนเข้าประชุม (ตึก 4 ชั้น ชั้น 4 ห้อง 4F)"},

    // --- คลินิกบริการแพทย์แผนไทย (TTM) ---
    {"id":"RTTM1","building":"TTM","floor":1,"roomNo":"TTM-1","name":"คลินิกบริการแพทย์แผนไทย @ สสจ.มุกดาหาร","head":"กลุ่มงานการแพทย์แผนไทยและการแพทย์ทางเลือก","phone":"ต่อ 501","type":"service","lx":-0.1,"lz":-0.1,"w":9.2,"d":5,"desc":"บริการตรวจรักษา นวดเพื่อสุขภาพ ประคบสมุนไพร อบไอน้ำสมุนไพร และจ่ายยาสมุนไพร"}
];

const REAL_PHOTO_SPOTS = [
    {
        id: 0,
        title: '📸 1. โฉมหน้าตึก 4 ชั้น (4F) • ระแนงบังแดด • แอร์เรียงตามคาน • ใต้ถุนจอดรถตู้',
        img: 'assets/20854.jpg',
        desc: 'มุมมองด้านทิศเหนือของตึก 4 ชั้น เห็นระแนงเหล็กบังแดดแนวนอนทุกชั้น คอมเพรสเซอร์แอร์วางบนคานยื่น โครงระแนงเหล็กดาดฟ้า (OSSC) และใต้ถุนชั้น 1 โล่งจอดรถตู้ สสจ.มุกดาหาร',
        pinPos: new THREE.Vector3(-23.0, 5.5, -45.5),
        cam: { radius: 34, theta: -2.80, phi: 1.35, targetX: -22.5, targetY: 5.5, targetZ: -42.0 }
    },
    {
        id: 1,
        title: '📸 2. ประตูรั้วเสาปูนหัวโค้ง • ป้าย OSSC สสจ.มห ← • ป้ายหมวกนิรภัย 100%',
        img: 'assets/20863.jpg',
        desc: 'ประตูทางเข้า-ออกด้านหลัง มีเสารั้วปูนสีอิฐหัวโค้งมน ป้ายสีน้ำเงิน "OSSC สสจ.มห ←" และป้ายพื้นที่สวมหมวกนิรภัย/คาดเข็มขัดนิรภัย 100%',
        pinPos: new THREE.Vector3(-27.5, 2.8, -56.5),
        cam: { radius: 26, theta: -2.95, phi: 1.32, targetX: -26.0, targetY: 4.0, targetZ: -48.0 }
    },
    {
        id: 2,
        title: '📸 3. ซุ้ม OSSC ครีบเหล็ก 4 ชั้น • ผนังทึบข้างตึก • รั้วไวนิล "ดื่มไม่ขับ"',
        img: 'assets/20855.jpg',
        desc: 'มุมเฉียงฝั่งตะวันออกเฉียงเหนือ เห็นผนังปูนทึบ 4 ชั้น โซน OSSC ที่มีครีบเหล็กสีเทาเข้มและระแนงดาดฟ้า กันสาดคอนกรีตยื่นชั้น 1 และป้ายไวนิล "ดื่มไม่ขับ"',
        pinPos: new THREE.Vector3(-7.0, 4.5, -45.5),
        cam: { radius: 28, theta: 2.35, phi: 1.32, targetX: -12.0, targetY: 6.2, targetZ: -39.5 }
    },
    {
        id: 3,
        title: '📸 4. ทางเชื่อมชั้น 2 • ป้ายจราจรคู่ [↱ / ↑] • รางระบายน้ำ • กรวยส้มหน้าบันไดไม้',
        img: 'assets/20847.jpg',
        desc: 'ช่องทางเดินรถกลางระหว่างตึกฟ้า (ซ้าย) และตึก 4 ชั้น (ขวา) เสาทางเชื่อมติดป้ายบังคับเลี้ยวขวาและตรงไป พื้นมีรางระบายน้ำตะแกรงเหล็ก และกรวยส้มข้างบันไดไม้ประตูขาว',
        pinPos: new THREE.Vector3(-12.5, 3.8, -28.0),
        cam: { radius: 17, theta: 1.57, phi: 1.45, targetX: -16.0, targetY: 3.5, targetZ: -27.2 }
    },
    {
        id: 4,
        title: '📸 5. เสาเขียวสูง 4 ชั้นฝั่งใต้ • กระถางต้นบอนกระดาษ • รถกระบะจอดใต้ถุน',
        img: 'assets/20858.jpg',
        desc: 'มุมมองย้อนจากฝั่งตะวันตกผ่านช่องกลางตึก เห็นเสาโครงสร้างสีเขียวตั้งยาวถึงชั้น 4 กระถางต้นไม้เรียงรายตามโคนเสา และรถจอดใต้ถุน',
        pinPos: new THREE.Vector3(-24.0, 3.5, -31.5),
        cam: { radius: 18, theta: -1.55, phi: 1.44, targetX: -20.0, targetY: 3.2, targetZ: -27.5 }
    },
    {
        id: 5,
        title: '📸 6. ทางวิ่งออกประตูหลัง • เส้นจอดรถสีเหลือง • ขอบเหลือง-ดำ • ป้ายรวิญศิริ mini mall',
        img: 'assets/20846.jpg',
        desc: 'ทางวิ่งฝั่งตะวันออกมุ่งหน้าออกสู่โซนหลัง พื้นปูนตีเส้นช่องจอดรถ ขวาเป็นขอบโรงจอดรถฝั่งตะวันออก มุ่งหน้าไปทางด้านหลังสำนักงาน',
        pinPos: new THREE.Vector3(20.5, 2.5, -22.0),
        cam: { radius: 20, theta: 0.02, phi: 1.44, targetX: 20.5, targetY: 2.5, targetZ: -26.0 }
    },
    {
        id: 6,
        title: '📸 7. ด้านข้างตึก 4 ชั้น • หน้าต่างบานกระทุ้ง 3 ช่อง • ประตูบานเกล็ดขาว',
        img: 'assets/20261109_163722.jpg',
        desc: 'ตัวอาคาร 4 ชั้นทาสีขาวอมเขียวตัดขอบเสา-คานสีเขียวมีน หน้าต่างบานกระทุ้งเรียง 3 ช่อง ชั้น 1 มีประตูบานเกล็ดสีขาวพร้อมบันไดไม้',
        pinPos: new THREE.Vector3(-6.5, 4.5, -36.0),
        cam: { radius: 15, theta: 1.25, phi: 1.38, targetX: -8.0, targetY: 5.0, targetZ: -35.0 }
    },
    {
        id: 7,
        title: '📸 8. คลินิกบริการแพทย์แผนไทย @ สสจ.มุกดาหาร (ใกล้ทางออกหลัง)',
        img: 'assets/20261109_163704.jpg',
        desc: 'หลังคาเมทัลชีทโค้งสีน้ำเงินสด ฉากระแนงไม้สีน้ำตาลติดป้าย "@ สสจ.มุกดาหาร" เสาลายฉลุสีเหลืองคู่ ราวเหล็กสีน้ำเงิน และม้านั่งหินอ่อนขาว',
        pinPos: new THREE.Vector3(14.5, 2.5, -46.0),
        cam: { radius: 22, theta: -0.35, phi: 1.28, targetX: 14.5, targetY: 2.5, targetZ: -46.0 }
    },
    {
        id: 8,
        title: '📸 9. โฉมหน้าตึก 1 (ตึกหน้า 2 ชั้น สีฟ้า) & ซุ้มมุขทางเข้าหลัก',
        img: 'assets/f122.jpg',
        desc: 'หน้าตึก 2 ชั้นสีฟ้าสด ป้ายชื่อสำนักงานสีน้ำเงินยาวตลอดแนวชั้น 2 ตรากระทรวงสาธารณสุข ซุ้มมุขหน้าจั่วทางเข้า และสวนหย่อมเสาธงชาติ',
        pinPos: new THREE.Vector3(-4.0, 2.8, -6.5),
        cam: { radius: 30, theta: 0.08, phi: 1.35, targetX: -5.0, targetY: 3.5, targetZ: -10.5 }
    },
    {
        id: 9,
        title: '📸 10. หอพระพุทธรูปประจำ สสจ. & ลานจอดรถตึกหน้า',
        img: 'assets/f12.jpg',
        desc: 'หอพระพุทธรูปยอดมณฑปสีทอง ฐานปูนสีฟ้า 3 ชั้น ลานจอดรถตึกหน้าตีเส้นสีเหลือง และปีกอาคารทิศตะวันตกที่มีกันสาดลูกฟูกโค้ง',
        pinPos: new THREE.Vector3(-38.0, 2.5, 2.0),
        cam: { radius: 25, theta: -0.35, phi: 1.32, targetX: -34.5, targetY: 2.5, targetZ: -1.5 }
    },
    {
        id: 10,
        title: '📸 11. ปีกอาคารตึก 1 & ม้านั่งสวนหย่อม',
        img: 'assets/f1.jpg',
        desc: 'มุมมองด้านหน้าทางเข้าตึก 1 ม้านั่งเหล็กดัดสีขาวบนลานหน้าอาคาร กันสาดลูกฟูกสีเงิน และโถงเชื่อมระหว่างปีกซ้ายกับตัวอาคารหลัก',
        pinPos: new THREE.Vector3(-21.0, 2.5, -2.0),
        cam: { radius: 24, theta: -0.35, phi: 1.32, targetX: -22.5, targetY: 3.2, targetZ: -6.0 }
    }
];

const TYPE_COLORS = {
    executive: 0xf59e0b,
    service:   0x10b981,
    academic:  0x0ea5e9,
    admin:     0x8b5cf6,
    digital:   0xec4899,
    meeting:   0x14b8a6
};

// ============================================================================
// 2. THREE.JS SCENE GLOBALS & BLENDER CAMPUS STATE
// ============================================================================
let scene, camera, renderer, raycaster, mouse;
let roomMeshes = [];
let roomMeshMap = {};
let wayfindingGroup = null;
let skyDomeMesh = null;
let htmlPins = [];
let siteGroundGroup = null;
let siteGroundLoaded = false;
let blenderBuildings = {};

const BASE_FLOOR_HEIGHT = 3.6;
let currentFloorFilter = 'ALL';
let currentBuildingFilter = 'ALL';
let currentExteriorMode = 'realistic';
let explodeFactor = 0;
let selectedRoomId = 'R221';
let isDaylightSky = true;

// Smooth Spherical Orbit Camera State (Calibrated for Blender Campus Layout)
let camState = {
    radius: 76,
    theta: 0.45,
    phi: 1.05,
    target: new THREE.Vector3(-8, 3.5, -26)
};
let camTargetState = {
    radius: 76,
    theta: 0.45,
    phi: 1.05,
    target: new THREE.Vector3(-8, 3.5, -26)
};
let isDragging = false;
let dragButton = 0;
let prevMouse = { x: 0, y: 0 };

// (Procedural 3D models cleared — using Blender GLB modular campus models)

// ============================================================================
// 3. INITIALIZE 3D SCENE, SKY DOME & BLENDER CAMPUS MODELS
// ============================================================================
function init3DScene() {
    const container = document.getElementById('canvas-container');
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x60a5fa);

    camera = new THREE.PerspectiveCamera(44, w / h, 0.5, 450);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h, false);
    const isMobileViewport = (window.innerWidth < 768) || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const gl = renderer.getContext();
    const dbgInfo = gl && gl.getExtension('WEBGL_debug_renderer_info');
    const gpuRenderer = dbgInfo ? String(gl.getParameter(dbgInfo.UNMASKED_RENDERER_WEBGL) || '') : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software|Basic Render/i.test(gpuRenderer);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, (isMobileViewport || isSoftwareGl) ? 1.0 : 1.35));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    // Natural Daylight & Shadows covering full 94x96m Blender campus
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x334155, 0.9);
    hemiLight.position.set(0, 65, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.3);
    sunLight.position.set(35, 70, 20);
    sunLight.target.position.set(-10, 0, -25);
    scene.add(sunLight.target);
    sunLight.castShadow = true;
    const shadowRes = isMobileViewport ? 512 : 1024;
    sunLight.shadow.mapSize.width = shadowRes;
    sunLight.shadow.mapSize.height = shadowRes;
    sunLight.shadow.bias = -0.0004;
    sunLight.shadow.camera.near = 5;
    sunLight.shadow.camera.far = 200;
    const d = 68;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

    createAfternoonSkyDome();
    loadBlenderCampusModels();
    buildHTMLPins();
    setupMouseTouchControls();

    window.addEventListener('resize', onWindowResize);
    if (typeof ResizeObserver !== 'undefined') {
        let resizeTimer = 0;
        new ResizeObserver(() => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(onWindowResize, 100);
        }).observe(container);
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) requestRender(); });
    renderer.domElement.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();          // allow the browser to restore the context
        glContextLost = true;
    });
    renderer.domElement.addEventListener('webglcontextrestored', () => {
        glContextLost = false;
        requestRender();
    });
    requestRender();
}

function createAfternoonSkyDome() {
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 512; skyCanvas.height = 256;
    const ctx = skyCanvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#1d4ed8');
    grad.addColorStop(0.45, '#60a5fa');
    grad.addColorStop(0.85, '#cbd5e1');
    grad.addColorStop(1.0, '#94a3b8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Soft cumulus clouds
    for (let i = 0; i < 65; i++) {
        const cx = Math.random() * 512;
        const cy = 50 + Math.random() * 120;
        const r = 18 + Math.random() * 42;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    }
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    skyDomeMesh = new THREE.Mesh(
        new THREE.SphereGeometry(210, 32, 20),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide })
    );
    scene.add(skyDomeMesh);
}

// ============================================================================
// 4. MODULAR BLENDER CAMPUS INTEGRATION (GROUND & ALL BUILDINGS)
// ============================================================================
const BLENDER_CAMPUS_LAYOUT = {
    ground:  { url: 'assets/site_ground.glb?v=20261201v2',       pos: [0, 0, 0],           rotY: 0 },
    '4F':    { url: 'assets/bld4f_model.glb?v=20261201v2',       pos: [-22.5, 0.2, -42.2], rotY: Math.PI, floors: 4, focus: { radius: 36, theta: 0.42, phi: 1.10, target: [-22.5, 7.5, -42.2] }, pinPos: [-22.5, 17.5, -42.2] },
    '2F':    { url: 'assets/bld2f_model.glb?v=20261201v2',       pos: [-13.4, 0.0, -14.8], rotY: 0,       floors: 2, focus: { radius: 44, theta: 0.35, phi: 1.10, target: [-13.4, 4.0, -14.8] }, pinPos: [-13.4, 11.2, -14.8] },
    'TTM':   { url: 'assets/bld_ttm_model.glb?v=20261201v2',     pos: [22.0, 0.0, -47.0],  rotY: 0,       floors: 1, focus: { radius: 26, theta: 0.25, phi: 1.15, target: [23.5, 2.5, -47.5] },  pinPos: [22.0, 6.2, -47.0] },
    carport: { url: 'assets/bld_carport_model.glb?v=20261201v2', pos: [26.6, 0.1, -15.25], rotY: 0 },
    shrine:  { url: 'assets/bld_shrine_model.glb?v=20261201v2',  pos: [-40.35, 0.1, 3.55], rotY: 0 }
};

let shadowRefreshTimer = 0;
function refreshShadows() {
    clearTimeout(shadowRefreshTimer);
    shadowRefreshTimer = setTimeout(() => {
        if (renderer && renderer.shadowMap) {
            renderer.shadowMap.needsUpdate = true;
            requestRender();
        }
    }, 120);
}

function mapBlenderNodeToRoomId(bldId, name) {
    if (bldId === '4F') {
        // ชั้น 1 (1A-1E)
        if (name.includes('F1_A_Prachasamphan_OSSC')) return 'R411';
        if (name.includes('F1_B_Parking')) return 'R412';
        if (name.includes('F1_C_ElectricRoom')) return 'R413';
        if (name.includes('F1_D_Storage')) return 'R414';
        if (name.includes('F1_E_PumpRoom')) return 'R415';
        // ชั้น 2 (2A-2I)
        if (name.includes('F2_A_HealthInsurance')) return 'R421';
        if (name.includes('F2_B_NCD_Control')) return 'R422';
        if (name.includes('F2_C_Strategy')) return 'R423';
        if (name.includes('F2_D_ConsumerProtect')) return 'R424';
        if (name.includes('F2_E_MeetingRoom6')) return 'R425';
        if (name.includes('F2_F_ComputerCenter')) return 'R426';
        if (name.includes('F2_G_DigitalHealth')) return 'R427';
        if (name.includes('F2_H_BorderHealth')) return 'R428';
        if (name.includes('F2_I_DentalHealth')) return 'R429';
        // ชั้น 3 (3A-3I)
        if (name.includes('F3_A_HealthPromo')) return 'R431';
        if (name.includes('F3_B_EnvOccHealth')) return 'R432';
        if (name.includes('F3_C_HR_Management')) return 'R433';
        if (name.includes('F3_D_Communicable1')) return 'R434';
        if (name.includes('F3_E_Communicable2')) return 'R435';
        if (name.includes('F3_F_HealthEd_PR')) return 'R436';
        if (name.includes('F3_G_Mediation')) return 'R437';
        if (name.includes('F3_H_QualityService')) return 'R438';
        if (name.includes('F3_I_Legal')) return 'R439';
        // ชั้น 4 (4A-4F)
        if (name.includes('F4_B_EOC_Center')) return 'R441';
        if (name.includes('F4_E_ControlRoom')) return 'R442';
        if (name.includes('F4_A_WangThianMekHall')) return 'R443';
        if (name.includes('F4_C_Storage')) return 'R444';
        if (name.includes('F4_D_Kitchen')) return 'R445';
        if (name.includes('F4_F_SpeakerRoom')) return 'R446';
    } else if (bldId === '2F') {
        if (name.includes('F1_Center_Lobby')) return 'R211';
        if (name.includes('F1_Center_OfficeA') || name.includes('F1_Center_OfficeB')) return 'R212';
        if (name.includes('F1_Center_OfficeC') || name.includes('F1_RightWing_Hall')) return 'R213';
        if (name.includes('F1_LeftWing_Front')) return 'R214';
        if (name.includes('F2_LeftWing_Exec')) return 'R221';
        if (name.includes('F2_Center_OfficeA') || name.includes('F2_Center_OfficeB')) return 'R222';
        if (name.includes('F2_Center_OfficeC') || name.includes('F2_Center_OfficeD') || name.includes('F2_Skybridge_Hall')) return 'R223';
    } else if (bldId === 'TTM') {
        if (name.startsWith('TC_')) return 'RTTM1';
    }
    return null;
}

function configureBlenderMaterialsAndRooms(bldId, child) {
    const name = child.name || '';
    const targetRoomId = mapBlenderNodeToRoomId(bldId, name);
    const roomData = targetRoomId ? ROOMS_DB.find(r => r.id === targetRoomId) : null;
    // Cast shadows only on exterior shell/roof/core, skip interior rooms/labels for GPU speed
    const isExteriorCast = name.startsWith('Ext_') || name.includes('Roof') || name.includes('Awning') ||
        name.startsWith('Core_') || name.startsWith('ThaiClinic_0') || name.startsWith('Restroom_0');

    child.traverse(obj => {
        if (!obj.isMesh) return;
        obj.castShadow = isExteriorCast;
        obj.receiveShadow = true;
        if (obj.material) {
            const mName = obj.material.name || '';
            if (mName.includes('Glass')) {
                obj.material.transparent = true;
                obj.material.opacity = (mName.includes('Frosted') || mName.includes('Dark')) ? 0.58 : 0.35;
                obj.material.roughness = 0.1;
                obj.material.side = THREE.DoubleSide;
            }
        }
        if (roomData) {
            // Clone material so room highlight emissive affects only this room
            if (obj.material) obj.material = obj.material.clone();
            obj.userData = { roomId: targetRoomId, roomData };
            roomMeshes.push(obj);
            if (!roomMeshMap[targetRoomId]) roomMeshMap[targetRoomId] = obj;
        }
    });
}

function loadBuildingGlb(bldId, cfg, loader) {
    loader.load(cfg.url, (gltf) => {
        const root = new THREE.Group();
        root.name = `Blender_Building_${bldId}`;

        const entry = {
            group: root,
            floors: {},
            roof: new THREE.Group(),
            shell: new THREE.Group(),
            core: new THREE.Group(),
            maxFloors: cfg.floors || 1,
            loaded: true
        };
        for (let f = 1; f <= entry.maxFloors; f++) {
            const fg = new THREE.Group();
            fg.name = `${bldId}_Floor_${f}`;
            entry.floors[f] = fg;
        }
        entry.roof.name = `${bldId}_Roof`;
        entry.shell.name = `${bldId}_Shell`;
        entry.core.name = `${bldId}_Core`;

        [...gltf.scene.children].forEach(child => {
            const name = child.name || '';
            configureBlenderMaterialsAndRooms(bldId, child);

            if (name.startsWith('F1_') || name.startsWith('Floor1_') || name.startsWith('Label_F1_') ||
                name.startsWith('TC_') || name.startsWith('RR_') || name.startsWith('Label_TC_') || name.startsWith('Label_RR_') ||
                name.startsWith('ThaiClinic_01_') || name.startsWith('ThaiClinic_Interior_') ||
                name.startsWith('Restroom_01_') || name.startsWith('Restroom_Interior_') ||
                name.startsWith('Sign_')) {
                entry.floors[1].add(child);
            } else if ((name.startsWith('F2_') || name.startsWith('Floor2_') || name.startsWith('Label_F2_')) && entry.floors[2]) {
                entry.floors[2].add(child);
            } else if ((name.startsWith('F3_') || name.startsWith('Floor3_') || name.startsWith('Label_F3_')) && entry.floors[3]) {
                entry.floors[3].add(child);
            } else if ((name.startsWith('F4_') || name.startsWith('Floor4_') || name.startsWith('Label_F4_')) && entry.floors[4]) {
                entry.floors[4].add(child);
            } else if (name.includes('Roof') || name.includes('Awning') || name === 'Ext_08_Roof_Corrugated_Sheets') {
                entry.roof.add(child);
            } else if (name.startsWith('Core_')) {
                entry.core.add(child);
            } else if (name.startsWith('Ext_') || name.startsWith('ThaiClinic_') || name.startsWith('Restroom_')) {
                entry.shell.add(child);
            } else {
                root.add(child);
            }
        });

        for (let f = 1; f <= entry.maxFloors; f++) root.add(entry.floors[f]);
        root.add(entry.roof, entry.shell, entry.core);

        root.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        root.rotation.y = cfg.rotY || 0;
        scene.add(root);

        blenderBuildings[bldId] = entry;
        updateBlenderCampusVisibility();
        requestRender();
        console.log(`[3D] Loaded Blender building ${bldId}`);
    }, undefined, (err) => {
        console.error(`[3D] Failed to load ${cfg.url}:`, err);
    });
}

function loadStaticStructureGlb(key, cfg, loader) {
    loader.load(cfg.url, (gltf) => {
        const g = gltf.scene;
        g.name = `Blender_Structure_${key}`;
        g.traverse(obj => {
            if (!obj.isMesh) return;
            obj.castShadow = true;
            obj.receiveShadow = true;
            obj.matrixAutoUpdate = false;
            obj.updateMatrix();
            if (obj.material && (obj.material.name || '').includes('Glass')) {
                obj.material.transparent = true;
                obj.material.opacity = 0.45;
                obj.material.roughness = 0.1;
                obj.material.side = THREE.DoubleSide;
            }
        });
        g.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        g.rotation.y = cfg.rotY || 0;
        g.matrixAutoUpdate = false;
        g.updateMatrix();
        scene.add(g);
        blenderBuildings[key] = { group: g, isStatic: true, loaded: true };
        refreshShadows();
        requestRender();
        console.log(`[3D] Loaded Blender structure ${key}`);
    }, undefined, (err) => {
        console.error(`[3D] Failed to load ${cfg.url}:`, err);
    });
}

function hideModelLoadingPill() {
    const pill = document.getElementById('model-loading-pill');
    if (!pill || pill.dataset.done === '1') return;
    pill.dataset.done = '1';
    const bar = document.getElementById('model-loading-bar');
    if (bar) bar.style.width = '100%';
    pill.style.opacity = '0';
    setTimeout(() => pill.classList.add('hidden'), 320);
}

function loadBlenderCampusModels() {
    if (typeof THREE.GLTFLoader === 'undefined') {
        console.error('GLTFLoader not available.');
        hideModelLoadingPill();
        return;
    }
    const loadingManager = new THREE.LoadingManager();
    loadingManager.onProgress = (_url, loaded, total) => {
        const bar = document.getElementById('model-loading-bar');
        const txt = document.getElementById('model-loading-text');
        const pct = Math.min(100, Math.max(10, Math.round((loaded / Math.max(1, total)) * 100)));
        if (bar) bar.style.width = `${pct}%`;
        if (txt && typeof t === 'function') txt.textContent = t('loading.progress', { pct });
    };
    loadingManager.onLoad = hideModelLoadingPill;
    setTimeout(hideModelLoadingPill, 12000);

    const loader = new THREE.GLTFLoader(loadingManager);

    // 1. Load Site Ground (Roads, curbs, sidewalks, lawns, fences)
    loader.load(BLENDER_CAMPUS_LAYOUT.ground.url, (gltf) => {
        siteGroundGroup = gltf.scene;
        siteGroundGroup.name = 'Site_Ground_Blender_Model';
        siteGroundGroup.traverse(child => {
            if (!child.isMesh) return;
            child.receiveShadow = true;
            if (child.name && child.name.startsWith('Ground_09_Fences')) {
                child.castShadow = true;
            }
            // Hide guide pads and placeholder labels since actual buildings sit on them
            if (child.name && (child.name.startsWith('Guide_') || child.name.startsWith('Label_'))) {
                child.visible = false;
            }
            child.matrixAutoUpdate = false;
            child.updateMatrix();
        });
        siteGroundGroup.matrixAutoUpdate = false;
        siteGroundGroup.updateMatrix();
        scene.add(siteGroundGroup);
        siteGroundLoaded = true;
        refreshShadows();
        requestRender();
        console.log('[3D] Loaded site_ground.glb');
    }, undefined, (err) => {
        console.error('[3D] Failed to load site_ground.glb:', err);
    });

    // 2. Load Main Buildings & Campus Structures
    loadBuildingGlb('4F', BLENDER_CAMPUS_LAYOUT['4F'], loader);
    loadBuildingGlb('2F', BLENDER_CAMPUS_LAYOUT['2F'], loader);
    loadBuildingGlb('TTM', BLENDER_CAMPUS_LAYOUT['TTM'], loader);
    loadStaticStructureGlb('carport', BLENDER_CAMPUS_LAYOUT.carport, loader);
    loadStaticStructureGlb('shrine', BLENDER_CAMPUS_LAYOUT.shrine, loader);

    // 3. Load Campus Environment Props (Flagpole, Signs, Vehicles, Streetlights, Trees, Shrubs)
    loadBlenderCampusProps(loader);
}

const BLENDER_PROP_TEMPLATES = {
    flagpole:    { url: 'assets/prop_flagpole.glb?v=20261201v2',     keepXZOrigin: true, castShadow: true },
    signEntry:   { url: 'assets/prop_sign_entry.glb?v=20261201v2',   castShadow: false },
    signExit:    { url: 'assets/prop_sign_exit.glb?v=20261201v2',    castShadow: false },
    signDir:     { url: 'assets/prop_sign_dir.glb?v=20261201v2',     castShadow: false },
    signParking: { url: 'assets/prop_sign_parking.glb?v=20261201v2', castShadow: false },
    signPwd:     { url: 'assets/prop_sign_pwd.glb?v=20261201v2',     castShadow: false },
    van:         { url: 'assets/prop_van.glb?v=20261201v2',          castShadow: true },
    sedan:       { url: 'assets/prop_sedan.glb?v=20261201v2',        castShadow: true },
    moto:        { url: 'assets/prop_moto.glb?v=20261201v2',         castShadow: true },
    streetlight: { url: 'assets/prop_streetlight.glb?v=20261201v2',  keepZOrigin: true, castShadow: true },
    transformer: { url: 'assets/prop_transformer.glb?v=20261201v2',  castShadow: true },
    tree1:       { url: 'assets/prop_tree1.glb?v=20261201v2',        castShadow: false },
    tree2:       { url: 'assets/prop_tree2.glb?v=20261201v2',        castShadow: false },
    tree3:       { url: 'assets/prop_tree3.glb?v=20261201v2',        castShadow: false },
    tree4:       { url: 'assets/prop_tree4.glb?v=20261201v2',        castShadow: false },
    shrub1:      { url: 'assets/prop_shrub1.glb?v=20261201v2',       castShadow: false },
    shrub2:      { url: 'assets/prop_shrub2.glb?v=20261201v2',       castShadow: false },
    shrub3:      { url: 'assets/prop_shrub3.glb?v=20261201v2',       castShadow: false },
    shrub4:      { url: 'assets/prop_shrub4.glb?v=20261201v2',       castShadow: false },
    shrub5:      { url: 'assets/prop_shrub5.glb?v=20261201v2',       castShadow: false }
};

const BLENDER_PROP_PLACEMENTS = [
    // Flagpole on octagonal pedestal
    { type: 'flagpole', pos: [0.0, 0.58, 0.0], rotY: 0 },

    // Campus Signage (Gates, Directory Totem, Parking, PWD)
    { type: 'signDir',     pos: [-13.3, 0.22, 5.6],   rotY: 0 },
    { type: 'signEntry',   pos: [-27.8, 0.24, 10.3],  rotY: 0 },
    { type: 'signExit',    pos: [23.8, 0.24, 10.3],   rotY: 0 },
    { type: 'signEntry',   pos: [-22.0, 0.24, -57.2], rotY: Math.PI },
    { type: 'signExit',    pos: [-33.5, 0.24, -57.2], rotY: Math.PI },
    { type: 'signParking', pos: [-17.8, 0.19, 1.2],   rotY: 0 },
    { type: 'signParking', pos: [24.6, 0.19, 1.2],    rotY: -Math.PI / 2 },
    { type: 'signPwd',     pos: [-4.2, 0.20, 0.6],    rotY: 0 },

    // Vehicles: MOPH Vans under 4F Ground Floor Parking & Front Bay
    { type: 'van',   pos: [-33.2, 0.22, -42.5], rotY: Math.PI },
    { type: 'van',   pos: [-29.2, 0.22, -42.5], rotY: Math.PI },
    // Front Lawn Parking Stalls
    { type: 'sedan', pos: [-16.3, 0.10, -2.0],  rotY: Math.PI },
    { type: 'sedan', pos: [-12.0, 0.10, -2.0],  rotY: Math.PI },
    { type: 'sedan', pos: [-7.7, 0.10, -2.0],   rotY: Math.PI },
    // Left Wing Front Stalls
    { type: 'sedan', pos: [-34.1, 0.10, 7.6],   rotY: 0 },
    { type: 'sedan', pos: [-29.1, 0.10, 7.6],   rotY: 0 },
    // East Carport Vehicles (Cars & Motorcycles)
    { type: 'sedan', pos: [26.4, 0.14, -22.8],  rotY: -Math.PI / 2 },
    { type: 'sedan', pos: [26.4, 0.14, -17.6],  rotY: -Math.PI / 2 },
    { type: 'sedan', pos: [26.4, 0.14, -12.3],  rotY: -Math.PI / 2 },
    { type: 'moto',  pos: [26.8, 0.14, -7.4],   rotY: -Math.PI / 2 },
    { type: 'moto',  pos: [26.8, 0.14, -6.2],   rotY: -Math.PI / 2 },
    { type: 'moto',  pos: [26.8, 0.14, -5.0],   rotY: -Math.PI / 2 },

    // Streetlights along South road sidewalk, East/West perimeters, and North alley (clear of all roofs/lanes)
    { type: 'streetlight', pos: [-35.0, 0.20, 11.6],  rotY: 0 },
    { type: 'streetlight', pos: [-15.0, 0.20, 11.6],  rotY: 0 },
    { type: 'streetlight', pos: [12.0, 0.20, 11.6],   rotY: 0 },
    { type: 'streetlight', pos: [29.2, 0.19, 4.5],    rotY: -Math.PI / 2 },
    { type: 'streetlight', pos: [29.2, 0.10, -32.0],  rotY: -Math.PI / 2 },
    { type: 'streetlight', pos: [-43.2, 0.22, -31.5], rotY: Math.PI / 2 },
    { type: 'streetlight', pos: [-43.2, 0.22, -45.0], rotY: Math.PI / 2 },
    { type: 'streetlight', pos: [-16.0, 0.14, -55.8], rotY: Math.PI },
    { type: 'streetlight', pos: [-2.5, 0.14, -55.8],  rotY: Math.PI },

    // Electrical Transformer & Utility Pole in NW corner behind 4F (broadside facing East; utility pole on North sidewalk)
    { type: 'transformer', pos: [-42.6, 0.14, -53.6], rotY: Math.PI / 2 },

    // Large, Medium, Flowering & Topiary Trees on open lawns & perimeters (clear of all buildings & roads)
    { type: 'tree1', pos: [27.5, 0.19, 6.5],    rotY: 2.3,  scale: 0.9 },
    { type: 'tree2', pos: [-18.0, 0.19, 8.2],   rotY: 0.8,  scale: 0.95 },
    { type: 'tree2', pos: [14.5, 0.19, 7.8],    rotY: 2.1,  scale: 0.95 },
    { type: 'tree2', pos: [27.5, 0.10, -35.0],  rotY: 1.1,  scale: 0.95 },
    { type: 'tree3', pos: [8.5, 0.19, 7.2],     rotY: 0.3,  scale: 0.9 },
    { type: 'tree3', pos: [-7.5, 0.19, 7.8],    rotY: 1.9,  scale: 0.9 },
    { type: 'tree3', pos: [13.5, 0.19, 2.5],    rotY: 2.7,  scale: 0.85 },
    { type: 'tree4', pos: [-4.0, 0.19, 2.2],    rotY: 0.2,  scale: 0.85 },
    { type: 'tree4', pos: [4.0, 0.19, 2.2],     rotY: 1.5,  scale: 0.85 },
    { type: 'tree4', pos: [9.5, 0.19, -0.5],    rotY: 0.9,  scale: 0.8 },

    // Decorative Shrubs & Tire Planters on lawns (removed from asphalt lanes)
    { type: 'shrub1', pos: [-9.0, 0.19, 9.2],   rotY: 0 },
    { type: 'shrub1', pos: [-5.5, 0.19, 9.2],   rotY: 0 },
    { type: 'shrub1', pos: [5.5, 0.19, 9.2],    rotY: 0 },
    { type: 'shrub1', pos: [9.0, 0.19, 9.2],    rotY: 0 },
    { type: 'shrub2', pos: [25.2, 0.19, 2.0],   rotY: 0 },
    { type: 'shrub2', pos: [26.8, 0.19, 2.0],   rotY: 0.8 },
    { type: 'shrub2', pos: [28.4, 0.19, 2.0],   rotY: 1.6 },
    { type: 'shrub3', pos: [-5.2, 0.19, 1.8],   rotY: 0.5 },
    { type: 'shrub3', pos: [5.2, 0.19, 1.8],    rotY: 2.1 },
    { type: 'shrub3', pos: [-16.0, 0.19, 3.0],  rotY: 1.2 },
    { type: 'shrub4', pos: [-2.2, 0.19, 4.5],   rotY: 0.4 },
    { type: 'shrub4', pos: [2.2, 0.19, 4.5],    rotY: 2.5 },
    { type: 'shrub4', pos: [13.8, 0.19, 4.8],   rotY: 1.1 },
    { type: 'shrub5', pos: [-9.5, 0.19, 5.5],   rotY: 0.7 },
    { type: 'shrub5', pos: [11.5, 0.19, 3.5],   rotY: 1.8 },
    { type: 'shrub5', pos: [25.5, 0.19, 7.8],   rotY: 0.3 }
];

let blenderPropsGroup = null;

function normalizePropTemplate(sceneRoot, cfg) {
    const wrapper = new THREE.Group();
    const box = new THREE.Box3().setFromObject(sceneRoot);
    const center = new THREE.Vector3();
    box.getCenter(center);

    const offX = cfg.keepXZOrigin ? 0 : -center.x;
    const offY = -box.min.y;
    const offZ = (cfg.keepXZOrigin || cfg.keepZOrigin) ? 0 : -center.z;
    const shouldCast = cfg.castShadow !== false;

    sceneRoot.traverse(obj => {
        if (!obj.isMesh) return;
        obj.castShadow = shouldCast;
        obj.receiveShadow = true;
        obj.matrixAutoUpdate = false;
        obj.updateMatrix();
    });

    sceneRoot.position.set(offX, offY, offZ);
    sceneRoot.matrixAutoUpdate = false;
    sceneRoot.updateMatrix();
    wrapper.add(sceneRoot);
    return wrapper;
}

function loadBlenderCampusProps(loader) {
    blenderPropsGroup = new THREE.Group();
    blenderPropsGroup.name = 'Blender_Campus_Props';
    blenderPropsGroup.matrixAutoUpdate = false;
    blenderPropsGroup.updateMatrix();
    scene.add(blenderPropsGroup);

    const byType = new Map();
    BLENDER_PROP_PLACEMENTS.forEach(p => {
        if (!byType.has(p.type)) byType.set(p.type, []);
        byType.get(p.type).push(p);
    });

    byType.forEach((instances, type) => {
        const cfg = BLENDER_PROP_TEMPLATES[type];
        if (!cfg) return;
        loader.load(cfg.url, (gltf) => {
            const template = normalizePropTemplate(gltf.scene, cfg);
            instances.forEach((inst, idx) => {
                const clone = (idx === 0) ? template : template.clone();
                clone.position.set(inst.pos[0], inst.pos[1], inst.pos[2]);
                clone.rotation.y = inst.rotY || 0;
                if (inst.scale) clone.scale.setScalar(inst.scale);
                clone.matrixAutoUpdate = false;
                clone.updateMatrix();
                blenderPropsGroup.add(clone);
            });
            if (cfg.castShadow !== false) refreshShadows();
            requestRender();
        }, undefined, (err) => {
            console.warn(`[3D] Failed to load prop ${cfg.url}:`, err);
        });
    });
}

function updateBlenderCampusVisibility() {
    const floorNum = (currentFloorFilter === 'ALL') ? 99 : parseInt(currentFloorFilter, 10);

    ['4F', '2F', 'TTM'].forEach(bId => {
        const entry = blenderBuildings[bId];
        if (!entry || !entry.loaded) return;

        for (let f = 1; f <= entry.maxFloors; f++) {
            const fg = entry.floors[f];
            if (fg) {
                fg.visible = (currentFloorFilter === 'ALL' || f <= floorNum);
                fg.position.y = (f - 1) * (explodeFactor * 2.5);
            }
        }
        if (entry.roof) {
            entry.roof.visible = (currentFloorFilter === 'ALL' && currentExteriorMode === 'realistic');
            entry.roof.position.y = entry.maxFloors * (explodeFactor * 2.5);
        }
        if (entry.shell) {
            entry.shell.visible = (currentFloorFilter === 'ALL' && currentExteriorMode !== 'interior');
        }
        if (entry.core) {
            entry.core.visible = true;
        }
    });
    refreshShadows();
    if (typeof requestRender === 'function') requestRender();
}

// ============================================================================
// 5. HTML 3D FLOATING PINS & CAMERA CONTROLS
// ============================================================================
function buildHTMLPins() {
    const container = document.getElementById('pins-container');
    container.innerHTML = '';
    htmlPins = [];

    // Building Roof Pins
    Object.values(BUILDINGS_META).forEach(bld => {
        const el = document.createElement('div');
        el.className = 'pin-3d';
        el.innerHTML = `
            <div onclick="focusBuilding3D('${bld.id}')" class="glass-panel px-2.5 py-1 rounded-xl border border-emerald-400/50 shadow-lg flex items-center gap-1.5 hover:border-amber-400">
                <img src="assets/logo MOPH.png" class="w-4 h-4 rounded-full bg-white p-0.5" onerror="this.style.display='none'">
                <span class="text-[11px] font-heading font-bold text-white whitespace-nowrap">${escapeHtml(bldShort(bld.id))}</span>
            </div>
        `;
        container.appendChild(el);
        const pinVec = new THREE.Vector3();
        htmlPins.push({
            el,
            type: 'building',
            buildingId: bld.id,
            _lx: -99999, _ly: -99999, _disp: '',
            getWorldPos: () => {
                const cfg = BLENDER_CAMPUS_LAYOUT[bld.id];
                if (cfg && cfg.pinPos) {
                    const yOff = (cfg.floors || bld.floors || 1) * explodeFactor * 2.5;
                    return pinVec.set(cfg.pinPos[0], cfg.pinPos[1] + yOff, cfg.pinPos[2]);
                }
                return pinVec.set(
                    bld.centerX,
                    bld.floors * BASE_FLOOR_HEIGHT + (bld.floors - 1) * explodeFactor * 2.2 + 2.4,
                    bld.centerZ
                );
            }
        });
    });

    // Executive Room Pin (Dr. Narong - R221 on 2F Floor 2 Left Wing)
    const execEl = document.createElement('div');
    execEl.className = 'pin-3d pin-executive';
    execEl.innerHTML = `
        <div onclick="focusRoom3D('R221')" class="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 p-1 pr-2.5 rounded-full shadow-2xl border-2 border-white flex items-center gap-1.5">
            <img src="assets/dr-Narong3.png" class="w-7 h-7 rounded-full object-cover object-top bg-white border border-amber-900"
                 onerror="this.onerror=null; this.src='assets/logo-moph.png'">
            <div class="leading-tight">
                <div class="text-[10px] font-heading font-extrabold">นพ.ณรงค์ จันทร์แก้ว</div>
                <div class="text-[9px] font-semibold">ห้องผู้บริหาร (ตึก 2F ชั้น 2)</div>
            </div>
        </div>
    `;
    container.appendChild(execEl);
    const execVec = new THREE.Vector3();
    htmlPins.push({
        el: execEl,
        type: 'executive',
        _lx: -99999, _ly: -99999, _disp: '',
        getWorldPos: () => execVec.set(-34.8, 9.8 + explodeFactor * 2.5, -9.6)
    });
}

const _pinProj = new THREE.Vector3();
const _gpsPinVec = new THREE.Vector3();
let _gpsLastState = { x: -99999, y: -99999, disp: '' };
function updateHTMLPinsPosition() {
    if (!camera || !renderer) return;
    const width = renderer.domElement.clientWidth;
    const height = renderer.domElement.clientHeight;

    for (let i = 0; i < htmlPins.length; i++) {
        const pin = htmlPins[i];
        const proj = _pinProj.copy(pin.getWorldPos()).project(camera);
        if (proj.z > 1) {
            if (pin._disp !== 'none') {
                pin._disp = 'none';
                pin.el.style.display = 'none';
            }
            continue;
        }
        const rx = Math.round((proj.x * 0.5 + 0.5) * width);
        const ry = Math.round((-(proj.y * 0.5) + 0.5) * height);
        if (pin._disp !== 'block') {
            pin._disp = 'block';
            pin.el.style.display = 'block';
        }
        if (pin._lx !== rx || pin._ly !== ry) {
            pin._lx = rx;
            pin._ly = ry;
            pin.el.style.left = rx + 'px';
            pin.el.style.top = ry + 'px';
        }
    }

    if (userGpsPinEl && userGpsBeacon && userGpsBeacon.visible) {
        _gpsPinVec.set(userGpsBeacon.position.x, 1.8, userGpsBeacon.position.z);
        const proj = _pinProj.copy(_gpsPinVec).project(camera);
        if (proj.z > 1) {
            if (_gpsLastState.disp !== 'none') {
                _gpsLastState.disp = 'none';
                userGpsPinEl.style.display = 'none';
            }
        } else {
            const rx = Math.round((proj.x * 0.5 + 0.5) * width);
            const ry = Math.round((-(proj.y * 0.5) + 0.5) * height);
            if (_gpsLastState.disp !== 'block') {
                _gpsLastState.disp = 'block';
                userGpsPinEl.style.display = 'block';
            }
            if (_gpsLastState.x !== rx || _gpsLastState.y !== ry) {
                _gpsLastState.x = rx;
                _gpsLastState.y = ry;
                userGpsPinEl.style.left = rx + 'px';
                userGpsPinEl.style.top = ry + 'px';
            }
        }
    }
}

function setupMouseTouchControls() {
    const dom = renderer.domElement;
    dom.style.touchAction = 'none';
    const pointers = new Map();   // pointerId -> {x, y}
    let pinchDist = 0;
    let dragMoved = 0;            // total px moved since pointerdown; >CLICK_SLOP = drag, not click
    const CLICK_SLOP = 6;
    const clampRadius = r => Math.max(10, Math.min(95, r));

    const orbit = (dx, dy) => {
        camTargetState.theta -= dx * 0.007;
        camTargetState.phi = Math.max(0.18, Math.min(Math.PI / 2 - 0.04, camTargetState.phi - dy * 0.006));
    };
    const pan = (dx, dy) => {
        // pan relative to camera heading so drag direction matches screen
        const s = 0.035 * (camState.radius / 44);
        const c = Math.cos(camState.theta), n = Math.sin(camState.theta);
        camTargetState.target.x -= (dx * c + dy * n) * s;
        camTargetState.target.z -= (-dx * n + dy * c) * s;
    };
    const twoPointerState = () => {
        const [a, b] = [...pointers.values()];
        return { dist: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
    };

    dom.addEventListener('pointerdown', (e) => {
        if (isAutoRotate) toggleAutoRotate(false);
        try { dom.setPointerCapture(e.pointerId); } catch (_) { /* pointer already gone */ }
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        isDragging = true;
        dragButton = e.pointerType === 'mouse' ? e.button : 0;
        prevMouse = { x: e.clientX, y: e.clientY };
        if (pointers.size === 1) dragMoved = 0;
        if (pointers.size === 2) {
            const st = twoPointerState();
            pinchDist = st.dist;
            prevMouse = { x: st.cx, y: st.cy };
            dragMoved = CLICK_SLOP + 1; // multi-touch never counts as a tap
        }
    });

    dom.addEventListener('pointermove', (e) => {
        if (!pointers.has(e.pointerId)) return;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (pointers.size >= 2) {
            const st = twoPointerState();
            if (pinchDist > 0) camTargetState.radius = clampRadius(camTargetState.radius * (pinchDist / st.dist));
            pinchDist = st.dist;
            pan(st.cx - prevMouse.x, st.cy - prevMouse.y);
            prevMouse = { x: st.cx, y: st.cy };
            requestRender();
            return;
        }

        const dx = e.clientX - prevMouse.x;
        const dy = e.clientY - prevMouse.y;
        prevMouse = { x: e.clientX, y: e.clientY };
        dragMoved += Math.abs(dx) + Math.abs(dy);
        if (dragButton === 0 && !e.shiftKey) orbit(dx, dy); else pan(dx, dy);
        requestRender();
    });

    const endPointer = (e) => {
        pointers.delete(e.pointerId);
        if (pointers.size < 2) pinchDist = 0;
        if (pointers.size === 1) {
            const [p] = [...pointers.values()];
            prevMouse = { x: p.x, y: p.y };
        }
        if (pointers.size === 0) isDragging = false;
    };
    dom.addEventListener('pointerup', endPointer);
    dom.addEventListener('pointercancel', endPointer);

    dom.addEventListener('wheel', (e) => {
        e.preventDefault();
        camTargetState.radius = clampRadius(camTargetState.radius + e.deltaY * 0.03);
        requestRender();
    }, { passive: false });

    dom.addEventListener('contextmenu', (e) => e.preventDefault());

    // Click Room Selection (ignored if the pointer was dragged)
    dom.addEventListener('click', (e) => {
        if (dragMoved > CLICK_SLOP) return;
        const rect = dom.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(roomMeshes, false);
        if (hits.length > 0 && hits[0].object.visible) {
            const rId = hits[0].object.userData.roomId;
            if (rId) focusRoom3D(rId);
        }
    });
}

// Render loop: full rate while the camera moves; ~15fps when idle (only traffic arrows bob);
// stopped entirely when the tab is hidden or the WebGL context is lost.
let rafId = 0;
let lastIdleRender = 0;
let forceRender = true;
let glContextLost = false;
let isAutoRotate = false;
let lastOrbitTick = 0;
const IDLE_FRAME_MS = 66;

function toggleAutoRotate(forceState) {
    isAutoRotate = (typeof forceState === 'boolean') ? forceState : !isAutoRotate;
    lastOrbitTick = performance.now();
    const btn = document.getElementById('btn-auto-rotate');
    const icon = document.getElementById('icon-auto-rotate');
    if (btn) {
        btn.className = isAutoRotate
            ? 'px-2.5 py-1.5 rounded-xl text-xs font-heading font-semibold bg-emerald-600 hover:bg-emerald-500 border border-emerald-400 text-white shadow flex items-center gap-1.5 transition cursor-pointer'
            : 'px-2.5 py-1.5 rounded-xl text-xs font-heading font-medium bg-slate-800/80 hover:bg-slate-700 border border-slate-600 text-slate-300 hover:text-white flex items-center gap-1.5 transition cursor-pointer';
    }
    if (icon) {
        icon.className = isAutoRotate ? 'fa-solid fa-rotate fa-spin text-white' : 'fa-solid fa-rotate text-emerald-400';
    }
    if (isAutoRotate) requestRender();
}
window.toggleAutoRotate = toggleAutoRotate;

function requestRender() {
    forceRender = true;
    if (!rafId && !document.hidden && !glContextLost) rafId = requestAnimationFrame(animate3D);
}

function cameraSettled() {
    return !isAutoRotate &&
           Math.abs(camTargetState.radius - camState.radius) < 0.002 &&
           Math.abs(camTargetState.theta - camState.theta) < 0.0002 &&
           Math.abs(camTargetState.phi - camState.phi) < 0.0002 &&
           camState.target.distanceToSquared(camTargetState.target) < 0.000004;
}

function animate3D(now) {
    rafId = 0;
    if (document.hidden || glContextLost) return;
    rafId = requestAnimationFrame(animate3D);
    now = now || performance.now();

    if (isAutoRotate && !isDragging) {
        const dt = Math.min(0.1, (now - (lastOrbitTick || now)) / 1000);
        lastOrbitTick = now;
        camTargetState.theta += dt * 0.22;
        forceRender = true;
    } else {
        lastOrbitTick = now;
    }

    const settled = cameraSettled() && !isDragging;
    if (settled && !forceRender && now - lastIdleRender < IDLE_FRAME_MS) return;
    lastIdleRender = now;
    forceRender = false;

    // Smooth camera interpolation
    camState.radius += (camTargetState.radius - camState.radius) * 0.1;
    camState.theta += (camTargetState.theta - camState.theta) * 0.1;
    camState.phi += (camTargetState.phi - camState.phi) * 0.1;
    camState.target.lerp(camTargetState.target, 0.1);

    camera.position.x = camState.target.x + camState.radius * Math.sin(camState.phi) * Math.sin(camState.theta);
    camera.position.y = camState.target.y + camState.radius * Math.cos(camState.phi);
    camera.position.z = camState.target.z + camState.radius * Math.sin(camState.phi) * Math.cos(camState.theta);
    camera.lookAt(camState.target);

    // Animate user GPS beacon pulse if present
    if (userGpsBeacon && userGpsBeacon.visible) {
        const pulse = 1 + Math.sin(now * 0.006) * 0.18;
        if (userGpsBeacon.children[0]) userGpsBeacon.children[0].scale.setScalar(pulse);
        forceRender = true;
    }

    updateHTMLPinsPosition();
    renderer.render(scene, camera);
}

function onWindowResize() {
    const container = document.getElementById('canvas-container');
    if (!container || !renderer || !camera) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    requestRender();
}

function disposeObject3D(root) {
    root.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
            (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(m => {
                if (m.map) m.map.dispose();
                m.dispose();
            });
        }
    });
}

function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ============================================================================
// 6. UI INTERACTION FUNCTIONS (FLOOR FILTER, EXPLODE, PHOTO SPOTS, WAYFINDING)
// ============================================================================
function setExteriorMode(mode) {
    currentExteriorMode = mode;
    ['realistic', 'hybrid', 'interior'].forEach(m => {
        const btn = document.getElementById(`btn-ext-${m}`);
        if (btn) {
            btn.className = (m === mode)
                ? 'px-2.5 py-1 rounded-lg text-xs font-heading font-semibold bg-emerald-600 text-white shadow flex items-center gap-1'
                : 'px-2.5 py-1 rounded-lg text-xs font-heading font-semibold text-slate-300 hover:bg-slate-800 flex items-center gap-1';
        }
    });

    const explodeWrap = document.getElementById('explode-control-wrap');
    if (explodeWrap) {
        if (mode === 'realistic') {
            explodeWrap.classList.remove('md:flex');
            explodeWrap.classList.add('hidden');
            explodeFactor = 0;
            const slider = document.getElementById('explode-slider');
            if (slider) slider.value = '0';
        } else {
            explodeWrap.classList.add('hidden', 'md:flex');
        }
    }

    updateBlenderCampusVisibility();
}

function toggleFloorDropdown() {
    const menu = document.getElementById('floor-dropdown-menu');
    const chevron = document.getElementById('floor-dropdown-chevron');
    if (!menu) return;
    const isHidden = menu.classList.contains('hidden');
    if (isHidden) {
        menu.classList.remove('hidden');
        menu.classList.add('flex');
        if (chevron) chevron.classList.add('rotate-180');
    } else {
        closeFloorDropdown();
    }
}

function closeFloorDropdown() {
    const menu = document.getElementById('floor-dropdown-menu');
    const chevron = document.getElementById('floor-dropdown-chevron');
    if (!menu) return;
    menu.classList.add('hidden');
    menu.classList.remove('flex');
    if (chevron) chevron.classList.remove('rotate-180');
}

window.toggleFloorDropdown = toggleFloorDropdown;
window.closeFloorDropdown = closeFloorDropdown;

document.addEventListener('click', (e) => {
    const container = document.getElementById('floor-picker-container');
    if (container && !container.contains(e.target)) {
        closeFloorDropdown();
    }
});

function select3DFloor(floor) {
    currentFloorFilter = floor;
    ['ALL', 1, 2, 3, 4].forEach(fl => {
        const btn = document.getElementById(`btn-fl-${fl}`);
        if (btn) {
            const isSel = (fl === floor);
            btn.className = isSel
                ? 'fl-btn w-full px-2.5 py-1.5 rounded-xl text-xs font-heading font-semibold text-left flex items-center justify-between bg-emerald-600 text-white shadow transition cursor-pointer'
                : 'fl-btn w-full px-2.5 py-1.5 rounded-xl text-xs font-heading font-semibold text-left flex items-center justify-between text-slate-300 hover:bg-slate-800 hover:text-white transition cursor-pointer';
            const check = btn.querySelector('.fl-check');
            if (check) {
                if (isSel) check.classList.remove('hidden');
                else check.classList.add('hidden');
            }
        }
    });

    const display = document.getElementById('current-floor-display');
    if (display) {
        const key = floor === 'ALL' ? 'floor.all' : `floor.${floor}`;
        display.setAttribute('data-i18n', key);
        display.textContent = typeof t === 'function' ? t(key) : (floor === 'ALL' ? 'ทุกชั้น' : `ชั้น ${floor}`);
    }

    const mSel = document.getElementById('mobile-floor-select');
    if (mSel) mSel.value = String(floor);

    if (floor !== 'ALL' && currentExteriorMode === 'realistic') {
        setExteriorMode('interior');
    }

    updateBlenderCampusVisibility();
    renderDirectoryList();
}

function handleExplodeSlider(val) {
    explodeFactor = parseFloat(val) / 100;
    updateBlenderCampusVisibility();
}

function renderBuildingFocusButtons() {
    const container = document.getElementById('building-focus-buttons');
    if (!container) return;
    let html = `
        <button onclick="focusBuilding3D('ALL')" class="bldg-btn ${currentBuildingFilter === 'ALL' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'} text-xs font-heading font-semibold px-2.5 py-1.5 rounded-xl">
            <i class="fa-solid fa-kaaba mr-1"></i><span data-i18n="bld.all">${t('bld.all')}</span>
        </button>
    `;
    Object.values(BUILDINGS_META).forEach(b => {
        const isActive = (currentBuildingFilter === b.id);
        const cls = isActive
            ? 'bldg-btn bg-emerald-600 text-white text-xs font-heading font-semibold px-2.5 py-1.5 rounded-xl shadow'
            : 'bldg-btn bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-heading font-medium px-2.5 py-1.5 rounded-xl border border-slate-700';
        html += `
            <button onclick="focusBuilding3D('${b.id}')" class="${cls}">
                ${escapeHtml(bldShort(b.id))}
            </button>
        `;
    });
    html += `
        <button onclick="focusSkybridge3D()" class="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-heading font-medium px-2.5 py-1.5 rounded-xl border border-amber-500/40">
            <i class="fa-solid fa-bridge mr-1"></i><span data-i18n="bld.bridge">${t('bld.bridge')}</span>
        </button>
    `;
    container.innerHTML = html;
}

function focusBuilding3D(bldId) {
    currentBuildingFilter = bldId;
    if (bldId === 'ALL') {
        camTargetState.radius = 76;
        camTargetState.theta = 0.45;
        camTargetState.phi = 1.05;
        camTargetState.target.set(-8, 3.5, -26);
    } else {
        const cfg = BLENDER_CAMPUS_LAYOUT[bldId];
        if (cfg && cfg.focus) {
            camTargetState.radius = cfg.focus.radius;
            camTargetState.theta = cfg.focus.theta;
            camTargetState.phi = cfg.focus.phi;
            camTargetState.target.set(cfg.focus.target[0], cfg.focus.target[1], cfg.focus.target[2]);
        } else {
            const b = BUILDINGS_META[bldId];
            if (b) {
                camTargetState.radius = Math.max(22, Math.max(b.width || 20, b.depth || 15) * 1.5);
                camTargetState.theta = 0.35;
                camTargetState.phi = 1.12;
                camTargetState.target.set(b.centerX, (b.floors * BASE_FLOOR_HEIGHT) / 2, b.centerZ);
            }
        }
    }
    renderDirectoryList();
    renderBuildingFocusButtons();
    if (typeof requestRender === 'function') requestRender();
}

function focusSkybridge3D() {
    setExteriorMode('realistic');
    camTargetState.radius = 24;
    camTargetState.theta = 1.45;
    camTargetState.phi = 1.15;
    camTargetState.target.set(-13.0, 4.5, -31.5);
    if (typeof requestRender === 'function') requestRender();
}

function focusBackExitRoute() {
    setExteriorMode('realistic');
    camTargetState.radius = 28;
    camTargetState.theta = 3.05;
    camTargetState.phi = 1.15;
    camTargetState.target.set(-26.0, 3.5, -48.0);
    if (typeof requestRender === 'function') requestRender();
}

function inspectRealPhotoSpot(spotIndex) {
    const spot = REAL_PHOTO_SPOTS[spotIndex];
    if (!spot) return;
    if (isAutoRotate) toggleAutoRotate(false);
    setExteriorMode('realistic');
    select3DFloor('ALL');

    camTargetState.radius = spot.cam.radius;
    camTargetState.theta = spot.cam.theta;
    camTargetState.phi = spot.cam.phi;
    camTargetState.target.set(spot.cam.targetX, spot.cam.targetY, spot.cam.targetZ);

    const card = document.getElementById('photo-compare-card');
    document.getElementById('photo-compare-title').textContent = spot.title;
    document.getElementById('photo-compare-img').src = spot.img;
    document.getElementById('photo-compare-desc').textContent = spot.desc;
    card.classList.remove('hidden');
    if (typeof requestRender === 'function') requestRender();
}

function closePhotoCompareCard() {
    document.getElementById('photo-compare-card').classList.add('hidden');
}

function focusRoom3D(roomId) {
    const room = ROOMS_DB.find(r => r.id === roomId);
    if (!room) return;
    if (isAutoRotate) toggleAutoRotate(false);
    selectedRoomId = roomId;

    if (currentBuildingFilter !== 'ALL' && currentBuildingFilter !== room.building) {
        currentBuildingFilter = 'ALL';
        renderBuildingFocusButtons();
    }

    if (!isSidebarOpen) {
        toggleSidebar(true);
    }
    toggleRoomDetailBody(true);

    if (currentExteriorMode === 'realistic') {
        setExteriorMode('interior');
    }
    select3DFloor(room.floor);

    roomMeshes.forEach(m => {
        const isSel = m.userData.roomId === roomId;
        if (m.material && m.material.emissive) {
            m.material.emissive.setHex(isSel ? 0x10b981 : 0x000000);
            m.material.emissiveIntensity = isSel ? 0.45 : 0;
        }
    });

    const targetMesh = roomMeshMap[roomId];
    if (targetMesh) {
        if (!targetMesh.userData._cachedCenter || targetMesh.userData._cachedExplode !== explodeFactor) {
            const wp = new THREE.Vector3();
            targetMesh.updateWorldMatrix(true, false);
            new THREE.Box3().setFromObject(targetMesh).getCenter(wp);
            targetMesh.userData._cachedCenter = wp;
            targetMesh.userData._cachedExplode = explodeFactor;
        }
        camTargetState.target.copy(targetMesh.userData._cachedCenter);
        camTargetState.radius = 22;
        camTargetState.phi = 1.02;
    } else if (BLENDER_CAMPUS_LAYOUT[room.building]?.focus) {
        const t = BLENDER_CAMPUS_LAYOUT[room.building].focus.target;
        camTargetState.target.set(t[0], (room.floor - 0.5) * 3.5, t[2]);
        camTargetState.radius = 26;
        camTargetState.phi = 1.02;
    }

    clearWayfinding3D();
    renderRoomDetail(room);
    if (!IS_KIOSK) syncRoomToUrl(roomId);
    renderDirectoryList();
    if (typeof requestRender === 'function') requestRender();
}

function getWalkingHint(room) {
    if (!room) return '';
    if (room.building === '2F') {
        return room.floor <= 1 ? t('walk.2f1') : t('walk.2f2', { n: room.floor });
    }
    if (room.building === '4F') {
        if (room.floor <= 1) return t('walk.4f1');
        if (room.floor === 2) return t('walk.4f2');
        return t('walk.4fn', { n: room.floor });
    }
    if (room.building === 'TTM') return t('walk.ttm');
    return t('walk.generic', { bld: bldShort(room.building), n: room.floor });
}

let shareResetTimer = 0;
async function shareSelectedRoom() {
    if (!selectedRoomId) return;
    const url = new URL(window.location.href);
    url.searchParams.set('room', selectedRoomId);
    const shareUrl = url.toString();

    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
            await navigator.clipboard.writeText(shareUrl);
            copied = true;
        } catch (_) { /* fallback below */ }
    }
    if (!copied) {
        const ta = document.createElement('textarea');
        ta.value = shareUrl;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { copied = document.execCommand('copy'); } catch (_) { /* ignore */ }
        ta.remove();
    }

    const txtEl = document.getElementById('text-share-room');
    const iconEl = document.getElementById('icon-share-room');
    if (txtEl) txtEl.textContent = t('room.copied');
    if (iconEl) iconEl.className = 'fa-solid fa-check text-emerald-400';
    clearTimeout(shareResetTimer);
    shareResetTimer = setTimeout(() => {
        if (txtEl) txtEl.textContent = t('room.share');
        if (iconEl) iconEl.className = 'fa-solid fa-share-nodes';
    }, 2000);
}
window.shareSelectedRoom = shareSelectedRoom;

function renderRoomDetail(room) {
    document.getElementById('detail-badge').textContent =
        `${bldShort(room.building)} • ${t('floor.n', { n: room.floor })} • ${t('room.n', { n: room.roomNo })}`;
    document.getElementById('detail-phone').innerHTML = room.phone
        ? `<i class="fa-solid fa-phone-volume mr-1"></i>${escapeHtml(room.phone)}` : '';
    document.getElementById('detail-title').textContent = roomName(room);
    document.getElementById('detail-head').textContent = room.head;
    document.getElementById('detail-desc').textContent = roomDesc(room);
    const walkText = document.getElementById('detail-walk-text');
    if (walkText) walkText.textContent = getWalkingHint(room);
    renderBookingStatus(room);
}

// ============================================================================
// WAYFINDING: Dijkstra over nav graph from the snapshot (NAV). Rooms are linked at
// runtime to the 2 nearest nodes on their building/floor, so admin room moves never break routes.
// ============================================================================
// ============================================================================
// WAYFINDING (ปิดการใช้งานระบบเดินทาง/นำทางทั้งหมดตามคำสั่งผู้ใช้งาน)
// ============================================================================
function draw3DWayfindingToSelected() {
    clearWayfinding3D();
}

function drawLegacyRoute() {
    clearWayfinding3D();
}

function describeRoute() {
    return [];
}

function renderRouteSteps() {
    const ol = document.getElementById('route-steps');
    if (ol) { ol.classList.add('hidden'); ol.innerHTML = ''; }
}

function clearWayfinding3D() {
    if (wayfindingGroup) {
        scene.remove(wayfindingGroup);
        disposeObject3D(wayfindingGroup);
        wayfindingGroup = null;
    }
    const btn = document.getElementById('btn-clear-route');
    if (btn) btn.classList.add('hidden');
}

function showToast(message, duration = 4000) {
    let toast = document.getElementById('app-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'app-toast';
        toast.className = 'fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-slate-900/95 text-white text-xs font-heading font-semibold shadow-2xl border border-sky-500/50 flex items-center gap-2 pointer-events-none transition-all duration-300 opacity-0 translate-y-2';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fa-solid fa-satellite-dish text-sky-400"></i> <span>${escapeHtml(message)}</span>`;
    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-2');
    }, duration);
}
window.showToast = showToast;

// ==========================================
// REAL-TIME GPS GEOLOCATION & BEACON
// Mukdahan Provincial Public Health Office
// Latitude: 16.541450° N, Longitude: 104.724250° E
// ==========================================
const CAMPUS_ORIGIN_LAT = 16.541450;
const CAMPUS_ORIGIN_LON = 104.724250;
const METERS_PER_DEG_LAT = 111320;
const METERS_PER_DEG_LON = 111320 * Math.cos(CAMPUS_ORIGIN_LAT * Math.PI / 180);

let userGpsBeacon = null;
let userGpsPinEl = null;

function locateUserGPS() {
    const btn = document.getElementById('btn-gps-locate');
    if (!navigator.geolocation) {
        showToast('เบราว์เซอร์หรืออุปกรณ์ของคุณไม่รองรับ GPS');
        return;
    }

    if (btn) {
        btn.classList.add('animate-pulse');
        const span = btn.querySelector('span');
        if (span) span.textContent = 'กำลังค้นหา...';
    }

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            if (btn) {
                btn.classList.remove('animate-pulse');
                const span = btn.querySelector('span');
                if (span) span.textContent = 'ตำแหน่งฉัน (GPS)';
            }

            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            const accuracy = Math.round(pos.coords.accuracy || 10);

            // Convert GPS (Lat, Lon) to Three.js scene coordinates (dx, dz)
            const dx = (lon - CAMPUS_ORIGIN_LON) * METERS_PER_DEG_LON;
            const dz = -(lat - CAMPUS_ORIGIN_LAT) * METERS_PER_DEG_LAT;
            const distFromCenter = Math.hypot(dx, dz);

            // Render / update 3D Beacon in Three.js
            if (!userGpsBeacon) {
                userGpsBeacon = new THREE.Group();

                // Outer pulsing ring
                const ringGeo = new THREE.RingGeometry(1.2, 1.8, 32);
                const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
                const ringMesh = new THREE.Mesh(ringGeo, ringMat);
                ringMesh.rotation.x = -Math.PI / 2;
                userGpsBeacon.add(ringMesh);

                // Inner bright dot
                const dotGeo = new THREE.CircleGeometry(0.8, 32);
                const dotMat = new THREE.MeshBasicMaterial({ color: 0x0284c7, side: THREE.DoubleSide });
                const dotMesh = new THREE.Mesh(dotGeo, dotMat);
                dotMesh.rotation.x = -Math.PI / 2;
                userGpsBeacon.add(dotMesh);

                // Pulse light
                const light = new THREE.PointLight(0x38bdf8, 2, 8);
                light.position.y = 1.0;
                userGpsBeacon.add(light);

                scene.add(userGpsBeacon);

                // Create floating HTML pin
                userGpsPinEl = document.createElement('div');
                userGpsPinEl.className = 'absolute z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full';
                userGpsPinEl.innerHTML = `
                    <div class="px-2.5 py-1 rounded-full bg-sky-600 text-white text-[11px] font-heading font-bold shadow-xl border border-sky-300 flex items-center gap-1 animate-bounce">
                        <i class="fa-solid fa-person text-xs"></i> <span>คุณอยู่ที่นี่</span>
                    </div>
                `;
                const container = document.getElementById('pins-container');
                if (container) container.appendChild(userGpsPinEl);
            }

            userGpsBeacon.position.set(dx, 0.12, dz);
            userGpsBeacon.visible = true;
            if (userGpsPinEl) userGpsPinEl.style.display = 'block';

            if (distFromCenter <= 400) {
                // Inside or close to campus
                camTargetState.target.set(dx, 0, dz);
                camTargetState.radius = 35;
                camTargetState.theta = -Math.PI / 4;
                camTargetState.phi = 0.55;
                showToast(`📍 พบตำแหน่งของคุณแล้ว (ความแม่นยำ ±${accuracy} ม.) ห่างจากศูนย์กลาง สสจ. ${Math.round(distFromCenter)} ม.`);
            } else {
                // Outside campus
                const distKm = (distFromCenter / 1000).toFixed(1);
                showToast(`📍 คุณอยู่นอกพื้นที่ สสจ.มุกดาหาร (ห่างออกไป ${distKm} กม.) — กำลังแสดงภาพจำลองสถานที่`);
                camTargetState.target.set(0, 0, 0);
                camTargetState.radius = 65;
            }
            forceRender = true;
        },
        (err) => {
            if (btn) {
                btn.classList.remove('animate-pulse');
                const span = btn.querySelector('span');
                if (span) span.textContent = 'ตำแหน่งฉัน (GPS)';
            }
            let msg = 'ไม่สามารถระบุพิกัด GPS ได้';
            if (err.code === 1) msg = 'กรุณาอนุญาตให้เบราว์เซอร์เข้าถึงตำแหน่ง GPS';
            else if (err.code === 2) msg = 'ไม่พบสัญญาณดาวเทียม GPS';
            else if (err.code === 3) msg = 'หมดเวลาค้นหาสัญญาณ GPS';
            showToast(msg);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
}
window.locateUserGPS = locateUserGPS;

function setTopDownCampusView() {
    camTargetState.radius = 96;
    camTargetState.theta = 0;
    camTargetState.phi = 0.08;
    camTargetState.target.set(-8, 0, -24);
    forceRender = true;
    showToast('มุมมองผังภาพรวม 90° (Top-Down View)');
}

function toggleDaylightTheme() {
    isDaylightSky = !isDaylightSky;
    if (skyDomeMesh) skyDomeMesh.visible = isDaylightSky;
    scene.background = new THREE.Color(isDaylightSky ? 0x60a5fa : 0x0f172a);
    document.getElementById('sky-mode-label').textContent = t(isDaylightSky ? 'sky.day' : 'sky.night');
}

function toggleAppFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
    } else {
        document.exitFullscreen().catch(() => {});
    }
}
window.toggleAppFullscreen = toggleAppFullscreen;

function toggleMiniMapCollapse() {
    const body = document.getElementById('minimap-body');
    const icon = document.getElementById('minimap-toggle-icon');
    body.classList.toggle('hidden');
    icon.className = body.classList.contains('hidden') ? 'fa-solid fa-chevron-down' : 'fa-solid fa-chevron-up';
}

let isSidebarOpen = true;

function toggleSidebar(forceState) {
    const sidebar = document.getElementById('sidebar-panel');
    const openBtn = document.getElementById('btn-expand-sidebar');
    if (!sidebar) return;

    if (typeof forceState === 'boolean') {
        isSidebarOpen = forceState;
    } else {
        isSidebarOpen = !isSidebarOpen;
    }

    if (isSidebarOpen) {
        sidebar.classList.remove('is-collapsed');
        if (openBtn) {
            openBtn.classList.remove('btn-visible');
            openBtn.classList.add('btn-hidden');
            setTimeout(() => {
                if (isSidebarOpen && openBtn) {
                    openBtn.classList.add('hidden');
                }
            }, 200);
        }
    } else {
        sidebar.classList.add('is-collapsed');
        if (openBtn) {
            openBtn.classList.remove('hidden');
            void openBtn.offsetWidth;
            openBtn.classList.remove('btn-hidden');
            openBtn.classList.add('btn-visible');
        }
    }
    if (typeof onWindowResize === 'function') {
        setTimeout(onWindowResize, 260);
    }
}

let isLeftPanelOpen = false;

function toggleLeftPanel(forceState) {
    const panel = document.getElementById('left-spots-panel');
    const openBtn = document.getElementById('btn-expand-left-panel');
    if (!panel) return;

    if (typeof forceState === 'boolean') {
        isLeftPanelOpen = forceState;
    } else {
        isLeftPanelOpen = !isLeftPanelOpen;
    }

    if (isLeftPanelOpen) {
        panel.classList.remove('is-collapsed');
        if (openBtn) {
            openBtn.classList.remove('btn-visible');
            openBtn.classList.add('btn-hidden');
            setTimeout(() => {
                if (isLeftPanelOpen && openBtn) {
                    openBtn.classList.add('hidden');
                }
            }, 200);
        }
    } else {
        panel.classList.add('is-collapsed');
        if (openBtn) {
            openBtn.classList.remove('hidden');
            void openBtn.offsetWidth;
            openBtn.classList.remove('btn-hidden');
            openBtn.classList.add('btn-visible');
        }
    }
}

window.toggleLeftPanel = toggleLeftPanel;

let isTopBarOpen = true;

function toggleTopBar(forceState) {
    const header = document.getElementById('top-bar');
    const openBtn = document.getElementById('btn-expand-topbar');
    if (!header) return;

    isTopBarOpen = (typeof forceState === 'boolean') ? forceState : !isTopBarOpen;

    if (isTopBarOpen) {
        header.classList.remove('is-collapsed');
        document.body.classList.remove('topbar-collapsed');
        if (openBtn) {
            openBtn.classList.remove('btn-visible');
            openBtn.classList.add('btn-hidden');
            setTimeout(() => {
                if (isTopBarOpen && openBtn) openBtn.classList.add('hidden');
            }, 300);
        }
    } else {
        if (typeof closeFloorDropdown === 'function') closeFloorDropdown();
        header.classList.add('is-collapsed');
        document.body.classList.add('topbar-collapsed');
        if (openBtn) {
            openBtn.classList.remove('hidden');
            void openBtn.offsetWidth;
            openBtn.classList.remove('btn-hidden');
            openBtn.classList.add('btn-visible');
        }
    }
}

window.toggleTopBar = toggleTopBar;

function toggleMobileSpotsModal(forceState) {
    const modal = document.getElementById('mobile-spots-modal');
    if (!modal) return;
    if (typeof forceState === 'boolean') {
        modal.classList.toggle('hidden', !forceState);
    } else {
        modal.classList.toggle('hidden');
    }
}
window.toggleMobileSpotsModal = toggleMobileSpotsModal;

function toggleRoomDetailBody(forceState) {
    const body = document.getElementById('room-detail-body');
    const icon = document.getElementById('icon-toggle-room-detail');
    const textSpan = document.getElementById('text-toggle-room-detail');
    if (!body) return;

    const isCurrentlyCollapsed = body.classList.contains('is-collapsed');
    const shouldCollapse = (typeof forceState === 'boolean') ? !forceState : !isCurrentlyCollapsed;

    if (shouldCollapse) {
        body.classList.add('is-collapsed');
        if (icon) icon.className = 'fa-solid fa-chevron-down text-[10px]';
        if (textSpan) textSpan.textContent = t('room.expand');
    } else {
        body.classList.remove('is-collapsed');
        if (icon) icon.className = 'fa-solid fa-chevron-up text-[10px]';
        if (textSpan) textSpan.textContent = t('room.minimize');
    }
}

// Expose to window explicitly so inline onclick always reaches them
window.toggleSidebar = toggleSidebar;
window.toggleRoomDetailBody = toggleRoomDetailBody;

function clearDirSearch() {
    const input = document.getElementById('dir-search');
    if (!input) return;
    input.value = '';
    renderDirectoryList();
}
window.clearDirSearch = clearDirSearch;

function selectQuickServiceChip(keyword) {
    const input = document.getElementById('dir-search');
    if (!input) return;
    const current = (input.value || '').trim();
    input.value = (current === keyword) ? '' : keyword;
    const matches = renderDirectoryList();
    if (input.value && Array.isArray(matches) && matches.length > 0) {
        if (matches.length === 1) {
            focusRoom3D(matches[0].id);
        } else {
            const firstBld = matches[0].building;
            const cfg = BLENDER_CAMPUS_LAYOUT[firstBld];
            if (cfg && cfg.focus) {
                if (isAutoRotate) toggleAutoRotate(false);
                camTargetState.radius = cfg.focus.radius;
                camTargetState.theta = cfg.focus.theta;
                camTargetState.phi = cfg.focus.phi;
                camTargetState.target.set(cfg.focus.target[0], cfg.focus.target[1], cfg.focus.target[2]);
                requestRender();
            }
        }
    }
}
window.selectQuickServiceChip = selectQuickServiceChip;

function renderDirectoryList() {
    const listEl = document.getElementById('directory-list');
    const q = (document.getElementById('dir-search').value || '').trim().toLowerCase();

    const clearBtn = document.getElementById('btn-clear-search');
    if (clearBtn) {
        if (q) { clearBtn.classList.remove('hidden'); clearBtn.classList.add('flex'); }
        else { clearBtn.classList.add('hidden'); clearBtn.classList.remove('flex'); }
    }
    document.querySelectorAll('.quick-chip').forEach(chip => {
        const active = q && (chip.dataset.chipQuery || '').toLowerCase() === q;
        chip.className = active
            ? 'quick-chip px-2 py-1 rounded-lg text-[11px] font-heading font-semibold bg-emerald-600 text-white border border-emerald-400 shadow transition cursor-pointer shrink-0'
            : 'quick-chip px-2 py-1 rounded-lg text-[11px] font-heading font-medium bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer shrink-0';
    });

    // While searching, ignore floor/building filters: visitors expect search to find everything.
    const hitService = {};
    const filtered = ROOMS_DB.filter(r => {
        if (q) {
            const kw = (SERVICES_BY_ROOM[r.id] || []).find(k => k.toLowerCase().includes(q));
            if (kw) hitService[r.id] = kw;
            return kw || [r.name, r.nameEn, r.roomNo, r.head, r.desc, r.descEn, r.phone].some(v => String(v || '').toLowerCase().includes(q));
        }
        const matchFloor = (currentFloorFilter === 'ALL' || r.floor === currentFloorFilter);
        const matchBld = (currentBuildingFilter === 'ALL' || r.building === currentBuildingFilter);
        return matchFloor && matchBld;
    });

    document.getElementById('dir-count-badge').textContent = t('dir.count', { n: filtered.length });
    lastSearchResultCount = filtered.length;

    listEl.innerHTML = filtered.map(r => {
        const isSel = r.id === selectedRoomId;
        const busy = currentBooking(r.id);
        return `
            <div role="button" tabindex="0" data-room-id="${escapeHtml(r.id)}" aria-pressed="${isSel}"
                 class="dir-item p-2.5 rounded-xl border transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 ${isSel ? 'bg-emerald-950/80 border-emerald-400 shadow-md' : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'}">
                <div class="flex items-center justify-between text-[10px] font-heading">
                    <span class="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 font-semibold">${escapeHtml(bldShort(r.building))} • ${escapeHtml(t('floor.n', { n: r.floor }))}</span>
                    <span class="text-amber-300 font-semibold">${escapeHtml(t('room.n', { n: r.roomNo }))}${r.phone ? ` (${escapeHtml(r.phone)})` : ''}</span>
                </div>
                <div class="text-xs font-heading font-bold text-white mt-1 leading-snug">${escapeHtml(roomName(r))}</div>
                <div class="text-[11px] text-slate-400 truncate mt-0.5">${escapeHtml(r.head)}</div>
                ${busy ? `<div class="text-[11px] text-rose-300 mt-0.5"><i class="fa-solid fa-circle mr-1 text-[8px]"></i>${escapeHtml(t('booking.busyShort', { until: fmtTime(busy.endsAt) }))}</div>` : ''}
                ${hitService[r.id] ? `<div class="text-[11px] text-sky-300 mt-0.5"><i class="fa-solid fa-circle-check mr-1"></i>${escapeHtml(hitService[r.id])}</div>` : ''}
            </div>
        `;
    }).join('') || `<div class="text-xs text-slate-400 p-3 text-center">${escapeHtml(t('dir.empty'))}</div>`;
    return filtered;
}

// Directory list: one delegated handler (click + Enter/Space) instead of inline onclick
function setupDirectoryListEvents() {
    const listEl = document.getElementById('directory-list');
    const pick = (e) => {
        const item = e.target.closest('.dir-item');
        if (item) focusRoom3D(item.dataset.roomId);
    };
    listEl.addEventListener('click', pick);
    listEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); }
    });
}

// Deep link: ?room=R441 opens that room (for QR codes on doors / signage)
function syncRoomToUrl(roomId) {
    try {
        const url = new URL(window.location.href);
        url.searchParams.set('room', roomId);
        history.replaceState(null, '', url);
    } catch (_) { /* file:// or sandboxed iframe: ignore */ }
}

function openRoomFromUrl() {
    const id = new URLSearchParams(window.location.search).get('room');
    if (id && ROOMS_DB.some(r => r.id === id)) focusRoom3D(id);
}

// ============================================================================
// I18N: Thai (default) / English. Static markup uses data-i18n / data-i18n-placeholder;
// data fields fall back to Thai when the English column is empty.
// To add a language: add a dict below + a button option; data needs *_xx columns (see docs).
// ============================================================================
const I18N = {
    th: {
        org: 'สำนักงานสาธารณสุขจังหวัดมุกดาหาร', tagline: 'ระบบผังอาคาร 3 มิติ และค้นหากลุ่มงานอัจฉริยะ',
        'floor.pick': 'เลือกชั้น:', 'floor.all': 'ทุกชั้น', 'floor.1': 'ชั้น 1', 'floor.2': 'ชั้น 2', 'floor.2b': 'ชั้น 2 (ทางเชื่อม)',
        'floor.3': 'ชั้น 3', 'floor.4': 'ชั้น 4', 'floor.n': 'ชั้น {n}', 'room.n': 'ห้อง {n}',
        'mode.exterior': 'นอกอาคารจริง', 'mode.hybrid': 'กึ่งโปร่งใส', 'mode.interior': 'ผังห้องภายใน',
        staff: 'เจ้าหน้าที่', 'sky.day': 'ท้องฟ้าจริง', 'sky.night': 'โหมดมืด',
        'sidebar.title': 'ข้อมูลห้อง & บริการ', 'sidebar.open': 'เปิดข้อมูลห้อง & ค้นหา', 'sidebar.close': 'พับแถบข้าง',
        'topbar.collapse': 'พับ', 'topbar.expand': 'แสดงแถบด้านบน',
        'orbit.label': 'หมุนโชว์', 'spots.btn': 'จุดเทียบภาพจริง 11 มุม',
        'loading.init': 'กำลังโหลดโมเดล 3D...', 'loading.progress': 'กำลังโหลดโมเดล 3D ({pct}%)',
        'room.floorplan': 'ดูผังห้องภายใน', 'room.share': 'แชร์พิกัด', 'room.copied': 'คัดลอกแล้ว!',
        'chip.ossc': 'ร้านยา/อย.', 'chip.gold': 'บัตรทอง', 'chip.doc': 'ส่งหนังสือ', 'chip.ttm': 'แพทย์แผนไทย', 'chip.meet': 'ห้องประชุม',
        'walk.2f1': 'เข้าประตูหน้าตึก 2 ชั้น (สีฟ้า) เดินเข้าโถงชั้น 1 ได้ทันที',
        'walk.2f2': 'เข้าตึกหน้า 2 ชั้น (สีฟ้า) → ขึ้นบันไดกลางไปชั้น {n}',
        'walk.4f1': 'อยู่ชั้น 1 ตึกหลัง 4 ชั้น (เข้าทางลานกลาง หรือประตูหลังถนนชาภูบาล)',
        'walk.4f2': 'ตึกหลัง 4 ชั้น: ขึ้นลิฟต์/บันไดไปชั้น 2 (หรือเดินข้ามสะพานเชื่อมจากตึกหน้า)',
        'walk.4fn': 'เข้าตึกหลัง 4 ชั้น → ขึ้นลิฟต์หรือบันไดไปชั้น {n} (เชื่อมสะพานชั้น 2 ได้)',
        'walk.ttm': 'อาคารชั้นเดียวฝั่งตะวันออก ติดลานจอดรถในร่ม เดินเข้าชั้น 1 ได้เลย',
        'walk.generic': 'อาคาร {bld} • ชั้น {n}',
        'room.toggle': 'ย่อ/ขยายเนื้อหาห้อง', 'room.expand': 'ขยาย', 'room.minimize': 'ย่อ',
        'bld.all': 'ภาพรวม', 'bld.2F': 'ตึกหน้า 2F (สีฟ้า)', 'bld.4F': 'ตึกหลัง 4F (สีขาว-เขียว)', 'bld.bridge': 'ทางเชื่อมชั้น 2', 'bld.TTM': 'แพทย์แผนไทย',
        explode: 'แยกชั้น:', 'route.clear': 'ปิดนำทาง', 'route.go': 'นำทาง 3D ไปห้องนี้', 'route.from': 'เริ่มจาก',
        'route.front': 'ทางเข้าหน้าสำนักงาน', 'route.back': 'ประตูหลัง ถนนชาภูบาล', 'route.nostairs': 'ไม่ใช้บันได',
        'route.none': 'ไม่พบเส้นทางไปห้องนี้',
        'route.noAccessible': 'ไม่มีเส้นทางที่ไม่ใช้บันไดไปห้องนี้ กรุณาติดต่อจุดประชาสัมพันธ์ ชั้น 1 ตึกหน้า เจ้าหน้าที่จะลงมาอำนวยความสะดวก',
        'step.start': 'เริ่มที่ {place}', 'step.up': 'ขึ้นบันได ไปชั้น {n}', 'step.down': 'ลงบันได ไปชั้น {n}',
        'step.liftUp': 'ขึ้นลิฟต์ ไปชั้น {n}', 'step.liftDown': 'ลงลิฟต์ ไปชั้น {n}',
        'step.enter': 'เข้า{place}', 'step.bridge': 'เดินข้ามทางเชื่อมชั้น 2 ไปตึกหลัง', 'step.via': 'ผ่าน{place}',
        'step.arrive': 'ถึง {name} (ห้อง {n})',
        'search.ph': 'ค้นหากลุ่มงาน หรือเรื่องที่มาติดต่อ เช่น ร้านยา, บัตรทอง', 'dir.title': 'รายการกลุ่มงาน/จุดบริการทั้งหมด',
        'dir.count': '{n} หน่วยงาน', 'dir.empty': 'ไม่พบ ลองพิมพ์เรื่องที่มาติดต่อ เช่น "ร้านยา", "บัตรทอง"',
        'booking.busy': 'กำลังใช้งาน: {title} (ถึง {until} น.)', 'booking.busyShort': 'กำลังใช้งาน ถึง {until} น.',
        'booking.free': 'ว่างตอนนี้', 'booking.next': 'ถัดไป: {title} {day} {from}-{to} น.', 'booking.today': 'วันนี้',
        'err.3dLoad': 'โหลดโมดูล 3 มิติไม่สำเร็จ ใช้รายชื่อกลุ่มงานด้านข้างค้นหาได้ตามปกติ',
        'err.webgl': 'อุปกรณ์นี้ไม่รองรับการแสดงผล 3 มิติ (WebGL) ใช้รายชื่อกลุ่มงานด้านข้างค้นหาได้ตามปกติ',
        langBtn: 'EN',
    },
    en: {
        org: 'Mukdahan Provincial Public Health Office', tagline: '3D building map & department finder',
        'floor.pick': 'Floor:', 'floor.all': 'All floors', 'floor.1': 'Floor 1', 'floor.2': 'Floor 2', 'floor.2b': 'Floor 2 (bridge)',
        'floor.3': 'Floor 3', 'floor.4': 'Floor 4', 'floor.n': 'Floor {n}', 'room.n': 'Room {n}',
        'mode.exterior': 'Exterior', 'mode.hybrid': 'See-through', 'mode.interior': 'Floor plan',
        staff: 'Staff', 'sky.day': 'Daylight', 'sky.night': 'Dark',
        'sidebar.title': 'Room Info & Services', 'sidebar.open': 'Open Room Info & Directory', 'sidebar.close': 'Hide sidebar',
        'topbar.collapse': 'Hide', 'topbar.expand': 'Show top bar',
        'orbit.label': 'Auto-orbit', 'spots.btn': '11 Real Photo Spots',
        'loading.init': 'Loading 3D models...', 'loading.progress': 'Loading 3D ({pct}%)',
        'room.floorplan': 'Floor Plan', 'room.share': 'Share Link', 'room.copied': 'Copied!',
        'chip.ossc': 'FDA / OSSC', 'chip.gold': 'Health Card', 'chip.doc': 'Documents', 'chip.ttm': 'Thai Med', 'chip.meet': 'Meeting',
        'walk.2f1': 'Enter front 2-storey blue building (1st floor lobby)',
        'walk.2f2': 'Enter front 2F building → take main stairs to Floor {n}',
        'walk.4f1': '1st floor of rear 4F building (via courtyard or Chaphubal Rd gate)',
        'walk.4f2': 'Rear 4F building: elevator/stairs to Floor 2 (or via Floor-2 bridge)',
        'walk.4fn': 'Enter rear 4F building → take elevator or stairs to Floor {n}',
        'walk.ttm': 'Single-storey clinic on the east side next to covered parking',
        'walk.generic': '{bld} • Floor {n}',
        'room.toggle': 'Toggle room detail', 'room.expand': 'Expand', 'room.minimize': 'Minimize',
        'bld.all': 'Overview', 'bld.2F': 'Front bldg (2F)', 'bld.4F': 'Rear bldg (4F)', 'bld.bridge': 'Floor-2 bridge', 'bld.TTM': 'Thai medicine',
        explode: 'Separate floors:', 'route.clear': 'Clear route', 'route.go': 'Show route to this room', 'route.from': 'From',
        'route.front': 'Main entrance', 'route.back': 'Back gate (Chaphubal Rd)', 'route.nostairs': 'No stairs',
        'route.none': 'No route found to this room.',
        'route.noAccessible': 'There is no step-free route to this room. Please ask at the information desk, front building floor 1, and staff will come down to assist you.',
        'step.start': 'Start at {place}', 'step.up': 'Take the stairs up to floor {n}', 'step.down': 'Take the stairs down to floor {n}',
        'step.liftUp': 'Take the elevator up to floor {n}', 'step.liftDown': 'Take the elevator down to floor {n}',
        'step.enter': 'Enter the {place}', 'step.bridge': 'Cross the floor-2 bridge to the rear building', 'step.via': 'Go through {place}',
        'step.arrive': 'Arrive at {name} (room {n})',
        'search.ph': 'Search department or service, e.g. pharmacy licence', 'dir.title': 'All departments & service points',
        'dir.count': '{n} units', 'dir.empty': 'Nothing found. Try what you came for, e.g. "pharmacy", "health card".',
        'booking.busy': 'In use: {title} (until {until})', 'booking.busyShort': 'In use until {until}',
        'booking.free': 'Free now', 'booking.next': 'Next: {title} {day} {from}-{to}', 'booking.today': 'today',
        'err.3dLoad': 'Could not load the 3D module. The directory list still works.',
        'err.webgl': 'This device cannot display 3D (WebGL). The directory list still works.',
        langBtn: 'ไทย',
    },
};
const LANGS = Object.keys(I18N);
let LANG = (() => {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    try { const v = localStorage.getItem('ssj3d.lang'); if (LANGS.includes(v)) return v; } catch (_) { /* storage blocked */ }
    return 'th';
})();

function t(key, vars) {
    const s = (I18N[LANG] && I18N[LANG][key]) ?? I18N.th[key] ?? key;
    return vars ? s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? '')) : s;
}
const roomName = r => (LANG === 'en' && r.nameEn) || r.name;
const roomDesc = r => (LANG === 'en' && r.descEn) || r.desc;
const bldShort = id => { const b = BUILDINGS_META[id]; return b ? ((LANG === 'en' && b.shortNameEn) || b.shortName) : id; };
const nodeLabel = n => (LANG === 'en' && n.labelEn) || n.label;

function applyI18n() {
    document.documentElement.lang = LANG;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    const btn = document.getElementById('btn-lang');
    if (btn) btn.textContent = t('langBtn');
    const sky = document.getElementById('sky-mode-label');
    if (sky) sky.textContent = t(isDaylightSky ? 'sky.day' : 'sky.night');
}

function setLang(lang) {
    LANG = LANGS.includes(lang) ? lang : 'th';
    try { localStorage.setItem('ssj3d.lang', LANG); } catch (_) { /* storage blocked */ }
    applyI18n();
    const room = ROOMS_DB.find(r => r.id === selectedRoomId);
    if (room) renderRoomDetail(room);
    renderDirectoryList();
    if (wayfindingGroup) draw3DWayfindingToSelected();
    buildHTMLPinsIfReady();
}

function buildHTMLPinsIfReady() {
    if (typeof buildHTMLPins === 'function' && renderer) { buildHTMLPins(); requestRender(); }
}

// ============================================================================
// MEETING-ROOM BOOKINGS (from snapshot). Status is computed from the clock.
// ============================================================================
let BOOKINGS = [];
const fmtTime = iso => new Date(iso).toLocaleTimeString(LANG === 'en' ? 'en-GB' : 'th-TH', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Bangkok' });
const fmtDay = iso => {
    const d = new Date(iso);
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok' });
    if (d.toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok' }) === today) return t('booking.today');
    return d.toLocaleDateString(LANG === 'en' ? 'en-GB' : 'th-TH', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Asia/Bangkok' });
};

function currentBooking(roomId, now = Date.now()) {
    return BOOKINGS.find(b => b.roomId === roomId && Date.parse(b.startsAt) <= now && now < Date.parse(b.endsAt)) || null;
}
function nextBooking(roomId, now = Date.now()) {
    return BOOKINGS.find(b => b.roomId === roomId && Date.parse(b.startsAt) > now) || null;
}

function renderBookingStatus(room) {
    const el = document.getElementById('detail-booking');
    if (!el) return;
    const hasAny = BOOKINGS.some(b => b.roomId === room.id) || room.type === 'meeting';
    if (!hasAny) { el.classList.add('hidden'); return; }
    const cur = currentBooking(room.id);
    const nxt = nextBooking(room.id);
    const lines = [cur
        ? t('booking.busy', { title: cur.title, until: fmtTime(cur.endsAt) })
        : t('booking.free')];
    if (nxt) lines.push(t('booking.next', { title: nxt.title, day: fmtDay(nxt.startsAt), from: fmtTime(nxt.startsAt), to: fmtTime(nxt.endsAt) }));
    el.textContent = lines.join(' · ');
    el.className = `mt-1.5 text-xs font-heading rounded-lg px-2 py-1 ${cur ? 'bg-rose-500/15 text-rose-200 border border-rose-500/30' : 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/30'}`;
}

// ============================================================================
// ANONYMOUS SEARCH STATS: one POST per finished query (1.5 s after typing stops).
// Server stores only the normalised text + daily counts; never IP or user.
// ============================================================================
let lastSearchResultCount = 0;
function setupSearchLogging() {
    const input = document.getElementById('dir-search');
    if (!input) return;
    let timer = 0, lastSent = '';
    input.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            const q = input.value.trim();
            if (q.length < 2 || q === lastSent) return;
            lastSent = q;
            fetch('api/v1/search-log', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ q: q.slice(0, 200), results: lastSearchResultCount }),
                keepalive: true,
            }).catch(() => { /* offline / static hosting: stats are best-effort */ });
        }, 1500);
    });
}

// ============================================================================
// DATA: snapshot from API, else static fallback, else the embedded ROOMS_DB above.
// ============================================================================
let NAV = null;
let SERVICES_BY_ROOM = {};
const DATA_SOURCES = ['api/v1/snapshot', 'data/snapshot.json'];

async function fetchJson(url, ms) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    try {
        const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
        return await res.json();
    } finally {
        clearTimeout(t);
    }
}

function isValidSnapshot(s) {
    return s && Array.isArray(s.rooms) && s.rooms.length > 0 &&
        s.rooms.every(r => r && typeof r.id === 'string' && typeof r.building === 'string' &&
            Number.isFinite(r.floor) && Number.isFinite(r.lx) && Number.isFinite(r.lz));
}

function applySnapshot(s) {
    // Dynamic building metadata from Database / API snapshot
    if (Array.isArray(s.buildings)) {
        const activeIds = new Set(s.buildings.map(b => b.id));
        // Remove buildings that were deleted from DB
        Object.keys(BUILDINGS_META).forEach(id => {
            if (!activeIds.has(id)) {
                delete BUILDINGS_META[id];
            }
        });

        s.buildings.forEach(b => {
            let col = 0x10b981;
            if (typeof b.color === 'string' && b.color.startsWith('#')) {
                col = parseInt(b.color.substring(1), 16);
            } else if (BUILDINGS_META[b.id]?.color) {
                col = BUILDINGS_META[b.id].color;
            }

            if (!BUILDINGS_META[b.id]) {
                BUILDINGS_META[b.id] = {
                    id: b.id,
                    name: b.name,
                    shortName: b.shortName,
                    nameEn: b.nameEn || '',
                    shortNameEn: b.shortNameEn || '',
                    floors: b.floors || 1,
                    centerX: Number.isFinite(b.centerX) ? b.centerX : 0,
                    centerZ: Number.isFinite(b.centerZ) ? b.centerZ : 0,
                    width: Number.isFinite(b.width) ? b.width : 16,
                    depth: Number.isFinite(b.depth) ? b.depth : 10,
                    rotY: Number.isFinite(b.rotY) ? b.rotY : 0,
                    color: col
                };
            } else {
                Object.assign(BUILDINGS_META[b.id], {
                    name: b.name,
                    shortName: b.shortName,
                    nameEn: b.nameEn || '',
                    shortNameEn: b.shortNameEn || '',
                    floors: b.floors || BUILDINGS_META[b.id].floors,
                    centerX: Number.isFinite(b.centerX) ? b.centerX : BUILDINGS_META[b.id].centerX,
                    centerZ: Number.isFinite(b.centerZ) ? b.centerZ : BUILDINGS_META[b.id].centerZ,
                    width: Number.isFinite(b.width) ? b.width : BUILDINGS_META[b.id].width,
                    depth: Number.isFinite(b.depth) ? b.depth : BUILDINGS_META[b.id].depth,
                    rotY: Number.isFinite(b.rotY) ? b.rotY : BUILDINGS_META[b.id].rotY,
                    color: col
                });
            }
        });
    }
    BOOKINGS = Array.isArray(s.bookings) ? s.bookings : [];
    ROOMS_DB = s.rooms
        .filter(r => BUILDINGS_META[r.building] && r.floor >= 1 && r.floor <= BUILDINGS_META[r.building].floors)
        .map(r => ({ head: '', phone: '', desc: '', type: 'admin', w: 5, d: 5, ...r }));
    SERVICES_BY_ROOM = {};
    (s.services || []).forEach(sv => (SERVICES_BY_ROOM[sv.roomId] ||= []).push(sv.keyword));
    NAV = s.nav && Array.isArray(s.nav.nodes) && s.nav.nodes.length && Array.isArray(s.nav.edges) ? s.nav : null;
    if (Array.isArray(s.photos)) {
        const photosByKey = new Map(s.photos.map(p => [p.photoKey, p]));
        s.photos.forEach(p => {
            if (p.category === 'spot' && p.spotIndex !== null && REAL_PHOTO_SPOTS[p.spotIndex] && p.fileName) {
                const src = `assets/${p.fileName}`;
                REAL_PHOTO_SPOTS[p.spotIndex].img = src;
                if (p.title) REAL_PHOTO_SPOTS[p.spotIndex].title = p.title;
                document.querySelectorAll(`button[onclick*="inspectRealPhotoSpot(${p.spotIndex})"] img`).forEach(img => {
                    img.src = src;
                    if (p.title) img.alt = p.title;
                });
            }
        });
        const dr = photosByKey.get('dr-narong');
        if (dr && dr.fileName) {
            const drSrc = `assets/${dr.fileName}`;
            document.querySelectorAll('img[alt="นพ.ณรงค์ จันทร์แก้ว"], .pin-executive img').forEach(img => {
                img.src = drSrc;
            });
        }
    }
    renderBuildingFocusButtons();
}

async function loadSnapshot() {
    for (const url of DATA_SOURCES) {
        try {
            const s = await fetchJson(url, 5000);
            if (isValidSnapshot(s)) { applySnapshot(s); return url; }
            console.warn('invalid snapshot from', url);
        } catch (err) {
            console.warn('snapshot unavailable:', err.message);
        }
    }
    return 'embedded';
}

// ============================================================================
// KIOSK MODE (?kiosk=1): no staff link, no URL rewriting, auto-reset after idle.
// ============================================================================
const IS_KIOSK = new URLSearchParams(window.location.search).get('kiosk') === '1';
const KIOSK_IDLE_MS = 120000;

function resetKiosk() {
    const search = document.getElementById('dir-search');
    if (search) search.value = '';
    clearWayfinding3D();
    if (renderer) {
        select3DFloor('ALL');
        setExteriorMode('realistic');
    }
    focusBuilding3D('ALL');
    closePhotoCompareCard();
    renderDirectoryList();
}

function setupKiosk() {
    if (!IS_KIOSK) return;
    document.documentElement.classList.add('kiosk');
    document.querySelectorAll('[data-hide-in-kiosk]').forEach(el => el.remove());
    let timer = 0;
    const arm = () => { clearTimeout(timer); timer = setTimeout(resetKiosk, KIOSK_IDLE_MS); };
    ['pointerdown', 'keydown', 'wheel'].forEach(ev => window.addEventListener(ev, arm, { passive: true }));
    window.addEventListener('contextmenu', e => e.preventDefault());
    arm();
}

// Start 3D App on Window Load
window.addEventListener('load', async () => {
    setupKiosk();
    applyI18n();
    document.getElementById('btn-lang')?.addEventListener('click', () => setLang(LANG === 'th' ? 'en' : 'th'));
    setupSearchLogging();
    await loadSnapshot();

    // Booking status changes with the clock; data (bookings, edits) refreshes every 5 min (ETag makes it cheap).
    setInterval(() => {
        const room = ROOMS_DB.find(r => r.id === selectedRoomId);
        if (room) renderBookingStatus(room);
        renderDirectoryList();
    }, 60000);
    setInterval(async () => {
        if (document.hidden) return;
        const src = await loadSnapshot();
        if (src === 'embedded') return;
        const room = ROOMS_DB.find(r => r.id === selectedRoomId);
        if (room) renderRoomDetail(room);
        renderDirectoryList();
    }, 300000);
    if (!ROOMS_DB.some(r => r.id === selectedRoomId) && ROOMS_DB.length) selectedRoomId = ROOMS_DB[0].id;
    const initialRoom = ROOMS_DB.find(r => r.id === selectedRoomId);
    if (initialRoom) renderRoomDetail(initialRoom);

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
        navigator.serviceWorker.register('sw.js').catch(err => console.warn('SW registration failed', err));
    }

    if (typeof THREE === 'undefined') {
        document.getElementById('canvas-container').innerHTML =
            `<div class="p-6 text-center text-amber-300 font-heading">${escapeHtml(t('err.3dLoad'))}</div>`;
    } else {
        try {
            init3DScene();
        } catch (err) {
            console.error('3D init failed', err);
            document.getElementById('canvas-container').innerHTML =
                `<div class="p-6 text-center text-amber-300 font-heading">${escapeHtml(t('err.webgl'))}</div>`;
        }
    }
    setupDirectoryListEvents();
    renderDirectoryList();
    if (renderer) openRoomFromUrl();
});
