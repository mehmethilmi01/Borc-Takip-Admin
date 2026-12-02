import {requireAdmin} from '../../../../_lib/admin.js';
import {json} from '../../../../_lib/auth.js';
export async function onRequestGet({request,env,params}){
  const r=await requireAdmin(request,env);if(r.err)return r.err;
  const row=await env.DB.prepare('SELECT sec_question,sec_answer FROM users WHERE id=?').bind(String(params.id||'')).first();
  if(!row)return json({error:'Kullanıcı bulunamadı.'},404);
  return json({question:row.sec_question||null,answer:row.sec_answer||null});
}
