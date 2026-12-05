// Webinar para padres. Lo usan la landing (/webinar19-12/) y el correo de confirmación
// (netlify/lib/webinar.mjs), así que fecha, hora y enlace del grupo se cambian solo aquí.
export const WEBINAR = {
  // Fin de la cuenta atrás: sábado 19 de diciembre de 2026, 11:00 (Madrid, CET = UTC+1)
  fechaISO: '2026-12-19T11:00:00+01:00',
  fechaTexto: 'sábado 19 de diciembre de 2026',
  fechaCorta: '19 de diciembre',
  // Tarjeta de la fecha en la landing
  diaSemana: 'Sábado',
  dia: '19',
  mes: 'Diciembre',
  hora: '11:00',
  zona: 'hora de Madrid',
  // El enlace de la emisión se manda por el grupo el día antes
  diaEnlace: 'viernes 18 de diciembre',
  // Grupo de WhatsApp (enlace de invitación sin parámetros de seguimiento)
  whatsapp: 'https://chat.whatsapp.com/JRDThDzZXDx5mYsOctbqaP',
};
