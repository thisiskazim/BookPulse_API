const { randomUUID } = require("node:crypto");
const itemRepository = require("../repositories/itemRepository");
const {
  VALID_PRIORITIES,
  VALID_STATUSES
} = require("../itemConstants");


function badRequest(message) {
  const error = new Error(message);
  error.status = 400;
  throw error;
}
function normalizeText(value) {
  return value.trim()
    .toLocaleLowerCase("tr-TR")
    .replace(/ı/g, "i");
}

async function search(keyword) {
  if (typeof keyword !== "string" || keyword.trim() === "") {
    badRequest("Arama kelimesi boş olamaz.");
  }

  const items = await itemRepository.getAll();
  const searchTerm = normalizeText(keyword);

  return items.filter((item) =>
    normalizeText(item.title).includes(searchTerm) ||
    normalizeText(item.description).includes(searchTerm)
  );
}

async function getByAssignee(assignee) {
  if (typeof assignee !== "string" || assignee.trim() === "") {
    badRequest("Sorumlu kişi adı boş olamaz.");
  }

  const items = await itemRepository.getAll();
  const searchName = normalizeText(assignee);

  return items.filter(
    (item) => normalizeText(item.assignee) === searchName
  );
}

function parsePositiveInteger(value, defaultValue, name) {
  if (value === undefined) {
    return defaultValue;
  }

  if (
    typeof value !== "string" ||
    !/^\d+$/.test(value) ||
    !Number.isSafeInteger(Number(value)) ||
    Number(value) < 1
  ) {
    badRequest(`${name} pozitif bir tam sayı olmalıdır.`);
  }

  return Number(value);
}

function findItemIndex(items, id) {
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    const error = new Error("Kayıt bulunamadı.");
    error.status = 404;
    throw error;
  }

  return index;
}

async function getAll(query = {}) {
  const { status, priority, sort } = query;

  const page = parsePositiveInteger(query.page, 1, "page");
  const limit = parsePositiveInteger(query.limit, 10, "limit");

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    badRequest("Geçersiz status değeri.");
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    badRequest("Geçersiz priority değeri.");
  }

  if (sort !== undefined && !["createdAt", "-createdAt"].includes(sort)) {
    badRequest("Sort değeri createdAt veya -createdAt olmalıdır.");
  }

  let items = await itemRepository.getAll();

  // Duruma göre filtreleme
  if (status) {
    items = items.filter((item) => item.status === status);
  }

  // Önceliğe göre filtreleme
  if (priority) {
    items = items.filter((item) => item.priority === priority);
  }

  // Tarihe göre sıralama
  if (sort === "createdAt") {
    items.sort(
      (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
    );
  }

  if (sort === "-createdAt") {
    items.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  // Sayfalama
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / limit);

  const startIndex = (page - 1) * limit;

  const paginatedItems = items.slice(
    startIndex,
    startIndex + limit
  );

  return {
    items: paginatedItems,
    pagination: {
      page,
      limit,
      totalItems,
      totalPages
    }
  };
}

async function getById(id) {
  const items = await itemRepository.getAll();
  const index = findItemIndex(items, id);

  return items[index];
}

async function create(data) {
  const now = new Date().toISOString();

  const newItem = {
    id: randomUUID(),
    title: data.title,
    description: data.description,
    status: data.status ?? "available",
    priority: data.priority,
    assignee: data.assignee,
    createdAt: now,
    updatedAt: now
  };

  return itemRepository.updateItems((items) => {
    items.push(newItem);
    return newItem;
  });
}

async function update(id, data) {
  return itemRepository.updateItems((items) => {
    const index = findItemIndex(items, id);
    const existingItem = items[index];

    const updatedItem = {
      ...existingItem,
      title: data.title,
      description: data.description,
      status: data.status ?? existingItem.status,
      priority: data.priority,
      assignee: data.assignee,
      updatedAt: new Date().toISOString()
    };

    items[index] = updatedItem;

    return updatedItem;
  });
}

async function remove(id) {
  return itemRepository.updateItems((items) => {
    const index = findItemIndex(items, id);
    const deletedItem = items.splice(index, 1)[0];

    return deletedItem;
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