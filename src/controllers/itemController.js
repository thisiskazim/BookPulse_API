const itemService = require("../services/itemService");

async function search(req, res) {
  const items = await itemService.search(req.query.keyword);

  res.status(200).json({
    success: true,
    count: items.length,
    data: items
  });
}

async function getByAssignee(req, res) {
  const items = await itemService.getByAssignee(
    req.params.assignee
  );

  res.status(200).json({
    success: true,
    count: items.length,
    data: items
  });
}


async function getAll(req, res) {
  const result = await itemService.getAll(req.query);

  res.status(200).json({
    success: true,
    data: result.items,
    pagination: result.pagination
  });
}

async function getById(req, res) {
  const item = await itemService.getById(req.params.id);

  res.status(200).json({
    success: true,
    data: item
  });
}

async function create(req, res) {
  const item = await itemService.create(req.body);

  res.status(201).json({
    success: true,
    message: "Kayıt başarıyla oluşturuldu.",
    data: item
  });
}

async function update(req, res) {
  const item = await itemService.update(
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "Kayıt başarıyla güncellendi.",
    data: item
  });
}

async function remove(req, res) {
  const item = await itemService.remove(req.params.id);

  res.status(200).json({
    success: true,
    message: "Kayıt başarıyla silindi.",
    data: item
  });
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  search,
  getByAssignee
};