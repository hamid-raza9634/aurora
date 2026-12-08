import { Reservation,Table } from '@/models';
export async function allocateTable({guests,date,time,preference}){
 const start=new Date(`${date}T${time}:00`); const end=new Date(start.getTime()+2*60*60*1000);
 const dayStart=new Date(date+'T00:00:00'); const dayEnd=new Date(date+'T23:59:59.999');
 const existing=await Reservation.find({date:{$gte:dayStart,$lte:dayEnd},status:{$in:['Pending','Confirmed']}}).select('time table tableNumber');
 const busy=new Set(); for(const r of existing){const s=new Date(`${date}T${r.time}:00`),e=new Date(s.getTime()+2*60*60*1000); if(start<e&&end>s&&r.table) busy.add(String(r.table));}
 const area=preference==='Any'?null:preference;
 const tables=await Table.find({active:true,capacity:{$gte:guests},...(area?{area}:{})}).sort({capacity:1});
 return tables.find(t=>!busy.has(String(t._id)))||null;
}
