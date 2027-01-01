/* Harga contoh dalam rupiah. Perbarui sesuai penawaran setempat sebelum transaksi. */
const RONGSOK_SEED = [
  ['Logam', 'kg', [
    ['Besi tua campur',4500,5500],['Besi plat',4800,5800],['Besi beton',4700,5700],
    ['Besi cor',4400,5400],['Besi ringan',4000,5000],['Besi tebal',5000,6000],
    ['Besi bekas mesin',4800,5800],['Besi kaleng',2500,3300],['Besi stainless 201',9000,11000],
    ['Stainless 304',18000,21000],['Stainless 316',30000,35000],['Tembaga super',110000,120000],
    ['Tembaga campur',95000,105000],['Tembaga dinamo',85000,95000],['Kuningan',65000,73000],
    ['Perunggu',70000,80000],['Aluminium profil',24000,28000],['Aluminium panci',18000,22000],
    ['Aluminium kaleng',16000,19500],['Aluminium kabel',15000,18000],['Aluminium velg',26000,30000],
    ['Seng',5000,6500],['Timbal (perlu pengelola berizin)',0,0]
  ]],
  ['Plastik', 'kg', [
    ['PET bening botol',4500,6000],['PET warna',2800,4000],['PET gelas bersih',4500,6000],
    ['HDPE putih',6500,8500],['HDPE warna',5000,6500],['HDPE hitam',4000,5500],
    ['PP gelas bening',6000,8000],['PP gelas warna',4000,5500],['PP karung',3000,4200],
    ['PP ember',5000,6500],['PP tutup botol',5500,7000],['LDPE bening',3500,5000],
    ['LDPE warna',2000,3200],['Plastik film campur',1200,2200],['PVC pipa',2500,3800],
    ['PS keras',2000,3000],['Styrofoam bersih',500,1000],['Plastik ABS',6000,8000],
    ['Plastik PC',5500,7500],['Plastik multilapis',0,0]
  ]],
  ['Kertas', 'kg', [
    ['Kardus OCC',2200,3000],['Kardus campur',1600,2300],['Kertas HVS putih',3200,4200],
    ['Kertas HVS warna',2300,3200],['Koran',2500,3400],['Buku bekas',2000,2800],
    ['Majalah',1400,2100],['Duplex',1300,2000],['Kertas semen',1000,1600],
    ['Kertas campur',1000,1700],['Arsip kantor',2600,3500],['Kertas kraft',1900,2700]
  ]],
  ['Kaca', 'kg', [
    ['Kaca bening pecah',500,900],['Kaca hijau',350,700],['Kaca cokelat',350,700],
    ['Kaca campur',200,500],['Kaca lembaran',400,800]
  ]],
  ['Karet', 'kg', [
    ['Ban luar bekas',1200,2000],['Ban dalam',3500,4800],['Karet industri',1500,2400],
    ['Karet campur',1000,1700],['Serpihan karet',1200,1900]
  ]],
  ['Tekstil', 'kg', [
    ['Kain katun perca',3000,4500],['Kain denim',2500,3800],['Kain poliester',1500,2500],
    ['Kain campur',1000,1800],['Karung tekstil',800,1500]
  ]],
  ['Kayu', 'kg', [
    ['Kayu palet bekas',700,1200],['Potongan kayu',400,800],['Serbuk kayu bersih',200,450],
    ['Kayu kemasan',500,900],['Ranting kering',200,400]
  ]],
  ['Organik', 'kg', [
    ['Daun kering',150,300],['Sisa sayur',100,250],['Sisa buah',150,300],
    ['Kompos matang',1200,1800],['Sekam padi',300,550],['Ampas kopi',300,600]
  ]],
  ['Konstruksi', 'kg', [
    ['Pecahan beton',100,250],['Pecahan bata',80,200],['Puing campur',0,0],
    ['Keramik pecah',80,180],['Pasir sisa bersih',150,350]
  ]],
  ['Elektronik', 'kg', [
    ['Kabel tembaga berisolasi',35000,45000],['Dinamo utuh',12000,16000],
    ['Motor listrik bekas',10000,14000],['PCB campur',15000,22000],
    ['Casing komputer',3000,4500],['Perangkat elektronik campur',2500,4000],
    ['Baterai bekas (perlu pengelola berizin)',0,0],['Lampu bekas (perlu pengelola berizin)',0,0]
  ]],
  ['Barang utuh', 'unit', [
    ['Pallet layak pakai',25000,40000],['Botol kaca utuh',500,900],
    ['Kardus utuh',1000,1800],['Kursi plastik bekas',10000,18000]
  ]]
];
