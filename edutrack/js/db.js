/* Day 6-8: IndexedDB helper. Stores: users, uploads, messages, meta, tutors, requests, saved, bookings */
const DB={
  _db:null,
  open(){
    return new Promise((res,rej)=>{
      if(this._db)return res(this._db);
      const r=indexedDB.open('edutrack_sims_v3',1);
      r.onupgradeneeded=e=>{
        const d=e.target.result;
        d.createObjectStore('users',{keyPath:'username'});
        d.createObjectStore('meta',{keyPath:'key'});
        ['uploads','messages','tutors','requests','saved','bookings'].forEach(s=>d.createObjectStore(s,{keyPath:'id',autoIncrement:true}));
      };
      r.onsuccess=()=>{this._db=r.result;res(this._db)};
      r.onerror=()=>rej(r.error);
    });
  },
  async tx(store,mode,fn){
    const d=await this.open();
    return new Promise((res,rej)=>{
      const t=d.transaction(store,mode),req=fn(t.objectStore(store));
      t.oncomplete=()=>res(req.result);t.onerror=()=>rej(t.error);
    });
  },
  put(s,v){return this.tx(s,'readwrite',o=>o.put(v))},
  get(s,k){return this.tx(s,'readonly',o=>o.get(k))},
  all(s){return this.tx(s,'readonly',o=>o.getAll())},
  del(s,k){return this.tx(s,'readwrite',o=>o.delete(k))}
};
