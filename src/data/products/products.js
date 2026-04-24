const products = [
  {
    id: 1,
    category: "tv",
    make: "Samsung",
    model: 'QLED 4K Q80C 65"',
    price: 1299,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/12016886/2a000001970b3cbb37e403a73b5ed4ed53b3/optimize",
      "https://avatars.mds.yandex.net/get-mpic/16055235/2a00000197a522b3c42a8d0d2c1a6e9a8122/optimize",
      "https://avatars.mds.yandex.net/get-mpic/15249557/2a000001970b3cbf1274b9cff8544f12d509/optimize"
    ],
    isSpecialOffer: true,
    brand: "Samsung"
  },
  {
    id: 2,
    category: "tv",
    make: "LG",
    model: 'OLED C3 55"',
    price: 1499,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/15250760/2a0000019680a1727b683f652d7cd427215b/optimize",
      "https://avatars.mds.yandex.net/get-mpic/13733939/2a000001968278d752874f9a61a199bc234a/optimize"
    ],
    brand: "LG"
  },
  {
    id: 3,
    category: "tv",
    make: "Sony",
    model: 'Bravia XR A80L 65"',
    price: 1899,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/11401175/2a00000192a04e30ea67cd2389c1a88c393d/optimize"
    ],
    isSpecialOffer: true,
    brand: "Sony"
  },
  {
    id: 4,
    category: "tv",
    make: "Samsung",
    model: 'Neo QLED 8K QN900C 75"',
    price: 3499,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/16505546/2a0000019a3d8fbf8408610438aed1b92af9/optimize",
      "https://avatars.mds.yandex.net/get-mpic/1912364/2a00000199d172daf0943c7678850e19ca68/optimize"
    ],
    brand: "Samsung"
  },
  {
    id: 5,
    category: "tv",
    make: "TCL",
    model: '6-Series 4K 55"',
    price: 649,
    images: [
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif"
    ],
    brand: "TCL"
  },
  {
    id: 6,
    category: "tv",
    make: "Hisense",
    model: 'U8K Mini-LED 65"',
    price: 899,
    images: [
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "Hisense"
  },
  {
    id: 7,
    category: "tv",
    make: "LG",
    model: 'NanoCell 75" 4K',
    price: 799,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/3907093/2a0000019b03e6e81cf49cb9691018895b01/optimize"
    ],
    brand: "LG"
  },
  {
    id: 8,
    category: "tv",
    make: "Sony",
    model: 'X90L 4K 55"',
    price: 999,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/10393486/2a0000019a061df74edd4729d1075411379a/optimize",
      "https://avatars.mds.yandex.net/get-mpic/15453732/2a00000198d14c346abad34cc8eb83757ea9/optimize"
    ],
    brand: "Sony"
  },
  {
    id: 9,
    category: "phone",
    make: "Apple",
    model: "iPhone 15 Pro Max",
    price: 1199,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/18412796/img_id5673947498180753827.jpeg/optimize",
      "https://avatars.mds.yandex.net/get-mpic/18761200/img_id3958974221445163498.jpeg/optimize",
      "https://avatars.mds.yandex.net/get-mpic/16067753/img_id1416213226283927573.jpeg/optimize"
    ],
    isSpecialOffer: true,
    brand: "Apple"
  },
  {
    id: 10,
    category: "phone",
    make: "Samsung",
    model: "Galaxy S24 Ultra",
    price: 1299,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/16300399/2a000001999494d42edc913d3d969f7ae42e/optimize",
      "https://avatars.mds.yandex.net/get-mpic/1862701/2a000001999494d435071fe5105523212c66/optimize"
    ],
    brand: "Samsung"
  },
  {
    id: 11,
    category: "phone",
    make: "Google",
    model: "Pixel 8 Pro",
    price: 999,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/15695766/2a0000019c8091e616f4bef98a1c06a1751d/optimize"
    ],
    brand: "Google"
  },
  {
    id: 12,
    category: "phone",
    make: "OnePlus",
    model: "12 Pro",
    price: 899,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/18674845/2a0000019aecc5518598a15e5fcab8fa072a/optimize",
      "https://avatars.mds.yandex.net/get-mpic/12258964/2a0000019aecc5517d1d444984fc586330c3/optimize"
    ],
    isSpecialOffer: true,
    brand: "OnePlus"
  },
  {
    id: 13,
    category: "phone",
    make: "Apple",
    model: "iPhone 15",
    price: 899,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/12491287/2a0000019398498d9bc8beefcddf2dedc300/optimize",
      "https://avatars.mds.yandex.net/get-mpic/1865278/2a000001920f4c9fc7be84e065853bea438e/optimize",
      "https://avatars.mds.yandex.net/get-mpic/1923922/2a00000192e3411517b1ab02b02a60c12001/optimize"
    ],
    brand: "Apple"
  },
  {
    id: 14,
    category: "phone",
    make: "Samsung",
    model: "Galaxy Z Fold 5",
    price: 1799,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/16640214/2a0000019aafb518be6ff7a971de153985fb/optimize"
    ],
    brand: "Samsung"
  },
  {
    id: 15,
    category: "phone",
    make: "Xiaomi",
    model: "14 Pro",
    price: 799,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/12505310/2a000001965e10b4a231530ecbbaac4c25aa/optimize",
      "https://avatars.mds.yandex.net/get-mpic/15243080/2a000001965e10b49eeb4de87bebd35db110/optimize"
    ],
    brand: "Xiaomi"
  },
  {
    id: 16,
    category: "phone",
    make: "Google",
    model: "Pixel 8",
    price: 699,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/12491287/2a0000018ec6b6e325eb42db029bc333dfa1/optimize"
    ],
    isSpecialOffer: true,
    brand: "Google"
  },
  {
    id: 17,
    category: "laptop",
    make: "Apple",
    model: 'MacBook Pro 16" M3 Max',
    price: 3499,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/13969676/2a0000019275d770319f941cdf721c35b186/optimize",
      "https://avatars.mds.yandex.net/get-mpic/4399094/2a0000019275d77035e48ae50da6309b2bf0/optimize",
      "https://avatars.mds.yandex.net/get-mpic/4397006/2a0000019275d7703275234e486ee4fdfa92/optimize"
    ],
    isSpecialOffer: true,
    brand: "Apple"
  },
  {
    id: 18,
    category: "laptop",
    make: "Dell",
    model: "XPS 15 9530",
    price: 1899,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/5235242/2a0000019307335b63bb201c294225446239/optimize",
      "https://avatars.mds.yandex.net/get-mpic/7653749/2a0000019307335b5f75f72a13c6fff6a10e/optimize"
    ],
    brand: "Dell"
  },
  {
    id: 19,
    category: "laptop",
    make: "Lenovo",
    model: "ThinkPad X1 Carbon Gen 11",
    price: 1699,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/18109999/2a0000019d3f42e2cfe834e01fcfcb46c656/optimize"
    ],
    brand: "Lenovo"
  },
  {
    id: 20,
    category: "laptop",
    make: "HP",
    model: 'Spectre x360 14"',
    price: 1499,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/13964805/2a0000019640a4a67108557133a9d2dffb01/optimize",
      "https://avatars.mds.yandex.net/get-mpic/5268102/2a0000019640a57900cf36f4a04b1e1532f3/optimize"
    ],
    brand: "HP"
  },
  {
    id: 21,
    category: "laptop",
    make: "Apple",
    model: 'MacBook Air 15" M3',
    price: 1299,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/7698402/2a0000019afd42007bcd81ff67f504a188c9/optimize",
      "https://avatars.mds.yandex.net/get-mpic/15294448/2a0000019afd447a97e0f4a525ec5228209c/optimize"
    ],
    isSpecialOffer: true,
    brand: "Apple"
  },
  {
    id: 22,
    category: "laptop",
    make: "ASUS",
    model: "ROG Zephyrus G14",
    price: 1599,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/16140568/2a0000019cbe2ded51a8ce425af3eb41301e/optimize",
      "https://avatars.mds.yandex.net/get-mpic/18717248/2a0000019cbe2ded50ba606fbe7c7cfff2bc/optimize",
      "https://avatars.mds.yandex.net/get-mpic/18234312/2a0000019cbe2ded4f6b8219226fa6e19b71/optimize"
    ],
    brand: "ASUS"
  },
  {
    id: 23,
    category: "laptop",
    make: "Microsoft",
    model: "Surface Laptop 5",
    price: 1299,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/5274753/2a000001927c3722103cb88a5e73dce2c678/optimize"
    ],
    brand: "Microsoft"
  },
  {
    id: 24,
    category: "laptop",
    make: "Acer",
    model: "Swift X 14",
    price: 899,
    images: [
      "https://avatars.mds.yandex.net/get-mpic/5209746/2a0000019209dd0e873603536b5555a19a8e/optimize",
      "https://avatars.mds.yandex.net/get-mpic/3699895/2a000001953c9090446774a3bbced99e5573/optimize"
    ],
    isSpecialOffer: true,
    brand: "Acer"
  }
];

export default products;