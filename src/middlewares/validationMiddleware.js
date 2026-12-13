const {
  VALID_PRIORITIES,
  VALID_STATUSES
} = require("../itemConstants");

function validateItem(req, res, next) {
  const { title, description, priority, assignee, status } =
    req.body || {};

  const errors = [];

  if (typeof title !== "string" || title.trim().length < 3) {
    errors.push("Başlık en az 3 karakter olmalıdır.");
  }

  if (typeof description !== "string" || description.trim().length < 5) {
    errors.push("Açıklama en az 5 karakter olmalıdır.");
  }

  if (!VALID_PRIORITIES.includes(priority)) {
    errors.push("Öncelik düşük, orta veya yüksek olmalıdır.");
  }

  if (typeof assignee !== "string" || assignee.trim().length === 0) {
    errors.push("Sorumlu kişi alanı zorunludur.");
  }

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    errors.push("Durum available, borrowed veya archived olmalıdır.");
  }

if (errors.length > 0) {
  const error = new Error("Validasyon hatası.");

  error.status = 400;
  error.errors = errors;

  return next(error);
}

  req.body.title = title.trim();
  req.body.description = description.trim();
  req.body.assignee = assignee.trim();

  next();
}

module.exports = validateItem;