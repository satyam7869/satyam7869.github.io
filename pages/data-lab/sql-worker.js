/* SQL.js is shipped locally; all practice queries run in this isolated worker. */
importScripts('vendor/sql-wasm.js');
const ready=initSqlJs({locateFile:f=>'vendor/'+f});
const raw=[
 [1,'O-101','Delhi',400,'2026-12-25 09:00:00'],[2,'O-102','Noida',250,'2026-12-25 09:01:00'],
 [3,'O-101','Delhi',400,'2026-12-25 09:02:00'],[4,'O-103','Delhi',-50,'2026-12-25 09:03:00'],
 [5,null,'Noida',200,'2026-12-25 09:04:00'],[6,'O-104','Delhi',300,'2026-12-25 09:05:00'],
 [7,'O-105','Noida',null,'2026-12-25 09:06:00'],[8,'O-106','Noida',150,'2026-12-25 09:07:00']
];
onmessage=async({data})=>{
 let db;
 try{
  const sql=String(data.sql||'').trim().replace(/;\s*$/,'');
  if(sql.length>6000||!/^(select|with)\b/i.test(sql)||sql.includes(';'))throw Error('Run one read-only SELECT or WITH query. Multiple statements are not supported.');
  const SQL=await ready;db=new SQL.Database();db.run('CREATE TABLE orders (row_id INTEGER,order_id TEXT,city TEXT,amount INTEGER,received_at TEXT)');for(const r of raw)db.run('INSERT INTO orders VALUES (?,?,?,?,?)',r);db.run('PRAGMA query_only=ON');
  const result=db.exec(sql);if(!result.length)throw Error('Your query returned no result table.');const {columns,values}=result[0];if(values.length>200||columns.length>20)throw Error('Result too large. Select up to 20 columns and 200 rows.');
  postMessage({id:data.id,columns,values});
 }catch(e){postMessage({id:data.id,error:String(e.message||e)})}finally{db?.close()}
};
