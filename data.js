const PHONE="918591465126", EMAIL="veltrixsystemsindia@gmail.com";
const ADDRESS="Vidyarthi Bhuvan, 3rd Floor, Shop No. 25, Plot No. 6, Lamington Road, Dreamland Cinema, Grant Road, Mumbai - 400004";
const MAP="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Vidyarthi Bhuvan, Lamington Road, Dreamland Cinema, Grant Road, Mumbai 400004");
const list=s=>s.split(",");
const gens=[];
for(const c of ["i3","i5","i7","i9"])for(const g of [8,9,10,11,12]){ if(c==="i3"&&g===9)continue; gens.push(c+" "+g+"th Gen"); }
const C={
 laptops:{name:"Laptops",art:"laptop",brands:list("Dell,HP,Lenovo,Asus,Acer,MSI,Apple"),label:"Processor",opts:gens},
 ram:{name:"RAM",art:"ram",brands:list("Kingston,Crucial,Corsair,Samsung,SK hynix,G.Skill,TeamGroup"),label:"Capacity",opts:list("8GB,16GB,32GB,64GB")},
 ssd:{name:"SSD",art:"ssd",brands:list("Samsung,Crucial,Kingston,WD,SanDisk"),label:"Capacity",opts:list("128GB,256GB,512GB,1TB,2TB,4TB")},
 hdd:{name:"Hard Disk",art:"hdd",brands:list("Seagate,WD,Toshiba"),label:"Capacity",opts:list("500GB,1TB,2TB,4TB,8TB")},
 nvme:{name:"NVMe",art:"nvme",brands:list("Samsung,Crucial,WD,Kingston,SK hynix"),label:"Capacity",opts:list("256GB,512GB,1TB,2TB,4TB")},
 desktops:{name:"Desktops",art:"desktop",brands:list("Dell,HP,Lenovo,Acer,Asus"),label:"Type",opts:list("Tiny PC,All-in-One,Tower Desktop")},
 servers:{name:"Servers",art:"server",brands:list("Dell,HPE,Lenovo,Supermicro"),label:"Type",opts:list("Tower Server,Rack Server")},
 monitors:{name:"Monitors",art:"monitor",brands:list("Dell,HP,LG,Samsung,Acer,BenQ,Lenovo"),label:"Size",opts:list("19 inch,22 inch,24 inch,27 inch,32 inch")},
 graphics:{name:"Graphics Cards",art:"gpu",brands:list("Asus,MSI,Gigabyte,Zotac,Sapphire"),label:"Memory",opts:list("4GB,6GB,8GB,12GB,16GB")},
 accessories:{name:"Accessories",art:"keyboard",brands:list("Logitech,Dell,HP,Lenovo,Asus,Acer,MSI"),label:"Item",opts:list("Keyboard,Mouse,Keyboard + Mouse Combo,Charger,Battery,Laptop Bag,Headset,Webcam")},
 apple:{name:"Apple",art:"laptop",brands:["Apple"],label:"Product",opts:list("MacBook Air,MacBook Pro,iMac,Mac mini")},
 cctv:{name:"CCTV",art:"cctv",brands:list("Hikvision,CP Plus,Dahua,Godrej"),label:"Item",opts:list("Dome Camera,Bullet Camera,DVR,NVR")},
 networking:{name:"Networking",art:"router",brands:list("TP-Link,D-Link,Cisco,Netgear,Ubiquiti"),label:"Item",opts:list("Router,Switch,Access Point,LAN Cable")}
};
// Har brand sirf wahi item dikhaye jo realistic ho
function has(cat,brand,o){
 if(cat==="laptops"&&brand==="Apple")return /(8|9|10)th/.test(o);
 if(cat==="graphics"&&brand==="Sapphire")return o!=="6GB";
 return true;
}
