const send = require('./_send');

const PARENTS = ['family', 'arafah', 'rawia'];
const KIDS = { homam: 'همام', hajar: 'هاجر', sara: 'سارة' };
const SENDERS = { family: 'العائلة', arafah: 'عرفة', rawia: 'راوية' };

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const { type, studentId, task, points, sender, time, message } = req.body || {};
  if (type === 'paid') {
    if (sender !== 'arafah' && sender !== 'rawia') return res.status(400).end();
    const paid = await send(Object.keys(KIDS), 'تم تسليم المصروف 💵✨',
      `${sender === 'rawia' ? 'قامت' : 'قام'} ${SENDERS[sender]} بتسليم المصروف وتصفير العداد لبدء تحدي جديد يا أبطال!`);
    return res.status(paid.status).json(await paid.json());
  }
  const name = KIDS[studentId];
  if (!name) return res.status(400).end();
  const clip = v => String(v || '').slice(0, 100);

  let r;
  if (type === 'done') {
    const verb = studentId === 'homam' ? 'أنجز' : 'أنجزت';
    r = await send(PARENTS, 'إنجاز جديد في أسرتي ✅',
      `${verb} ${name} هذه المهمة: ${clip(task)} — الآن على الساعة ${clip(time)}`);
  } else if (type === 'assigned' && SENDERS[sender]) {
    const sent = sender === 'rawia' || sender === 'family' ? 'أرسلت' : 'أرسل';
    r = await send([studentId], `مهمة جديدة من ${SENDERS[sender]} 📋`,
      `يا ${name}، ${sent} لك ${SENDERS[sender]} مهمة جديدة: "${clip(task)}" بقيمة ${Number(points) || 0} نقطة ⭐`);
  } else if (type === 'other' && message) {
    r = await send(PARENTS, 'Asrati App', clip(message));
  } else {
    return res.status(400).end();
  }
  res.status(r.status).json(await r.json());
};
