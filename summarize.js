export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Chỉ hỗ trợ POST." });
  const text = req.body?.text;
  if (typeof text !== "string" || !text.trim()) return res.status(400).json({ error: "Thiếu nội dung." });
  if (text.length > 20000) return res.status(400).json({ error: "Nội dung tối đa 20.000 ký tự." });
  if (!process.env.OPENAI_API_KEY) return res.status(500).json({ error: "Chưa cấu hình OPENAI_API_KEY trên Vercel." });
  try {
    const r = await fetch("https://api.openai.com/v1/responses", {method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${process.env.OPENAI_API_KEY}`},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-4.1-mini",instructions:"Bạn là QR CAMPUS AI hỗ trợ sinh viên. Tóm tắt tiếng Việt dễ hiểu theo các mục: 1. Nội dung chính 2. Thời hạn/ngày giờ 3. Sinh viên cần làm gì 4. Đối tượng áp dụng. Không suy đoán; nếu không có thông tin ghi 'Thông báo không nêu'. Kết thúc bằng lời nhắc đối chiếu thông báo gốc.",input:text})});
    const data=await r.json();if(!r.ok)return res.status(r.status).json({error:data.error?.message||"Lỗi AI"});
    const summary=(data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text).join("\n");
    return res.status(200).json({summary:summary||"AI không trả kết quả."});
  }catch{return res.status(500).json({error:"Không kết nối được AI."});}
}