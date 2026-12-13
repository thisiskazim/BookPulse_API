const fs = require("node:fs/promises");
const path = require("node:path");

const FILE_PATH = path.join(__dirname, "../../data/items.json");
const TEMP_PATH = `${FILE_PATH}.tmp`;

let writeQueue = Promise.resolve();

async function getAll() {
  const data = await fs.readFile(FILE_PATH, "utf8");
  const items = JSON.parse(data);

  if (!Array.isArray(items)) {
    throw new Error("Geçersiz veri dosyası.");
  }

  return items;
}

async function saveAll(items) {
  try {
    await fs.writeFile(
      TEMP_PATH,
      JSON.stringify(items, null, 2),
      "utf8"
    );

    await fs.rename(TEMP_PATH, FILE_PATH);
  } catch (error) {
    await fs.rm(TEMP_PATH, { force: true }).catch(() => {});
    throw error;
  }
}

function updateItems(callback) {
  const operation = writeQueue.then(async () => {
    const items = await getAll();
    const result = callback(items);

    await saveAll(items);

    return result;
  });

  writeQueue = operation.catch(() => {});

  return operation;
}

module.exports = {
  getAll,
  updateItems
};