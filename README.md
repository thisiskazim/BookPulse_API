# BookPulse — Dijital Kütüphane ve Kaynak Takip REST API

## Proje Hakkında

BookPulse, kurum veya ekip içerisindeki kitapların ve eğitim
kaynaklarının yönetilmesini sağlayan Node.js ve Express.js
tabanlı bir REST API uygulamasıdır.

Uygulama; kaynak ekleme, listeleme, güncelleme, silme,
arama, filtreleme, sıralama ve sayfalama işlemlerini destekler.


## Kullanılan Teknolojiler

- Node.js
- Express.js 5
- JavaScript (CommonJS)
- JSON
- Node.js File System (fs)
- Node.js Crypto
- Postman

## Proje Özellikleri

- CRUD işlemleri
- Büyük/küçük harf duyarsız arama
- Sorumlu kişiye göre listeleme
- Durum ve önceliğe göre filtreleme
- Tarihe göre sıralama
- Sayfalama
- Otomatik UUID oluşturma
- Otomatik tarih yönetimi
- Veri doğrulama (Validation Middleware)
- HTTP isteklerinin loglanması
- Merkezi hata yönetimi
- JSON tabanlı kalıcı veri depolama

## Kurulum ve Çalıştırma

### Gereksinimler

- Node.js (LTS)
- npm
- Git
- Postman (API testleri için)

### 1. Projeyi Klonlama

```bash
git clone https://github.com/KULLANICI_ADI/BookPulse.git
cd BookPulse
```

### 2. Bağımlılıkları Yükleme

```bash
npm install
```

### 3. Uygulamayı Çalıştırma

```bash
npm start
```

Geliştirme modunda çalıştırmak için:

```bash
npm run dev
```

Uygulama varsayılan olarak aşağıdaki adreste çalışacaktır:

http://localhost:3000

### 4. API'yi Test Etme

Tarayıcı veya Postman üzerinden aşağıdaki adrese GET isteği gönderin:

http://localhost:3000/items

Tüm API senaryolarını test etmek için proje içerisindeki
`postman_collection.json` dosyasını Postman'e import edin.

## Ek Kurulum Bilgileri

- Harici veritabanı kurulumu gerekmez.
- Ortam değişkeni (.env) yapılandırması gerekmez.
- Başlangıçta 6 örnek kaynak kaydı bulunmaktadır.
- Veriler `data/items.json` dosyasında saklanır.
- Log dosyası ilk HTTP isteğinden sonra otomatik oluşturulur.

## Klasör Yapısı

```text
BookPulse/
|── assets/..
├── data/
│   └── items.json
├── logs/
│   └── access.log
├── src/
│   ├── controllers/
│   │   └── itemController.js
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   ├── loggerMiddleware.js
│   │   └── validationMiddleware.js
│   ├── repositories/
│   │   └── itemRepository.js
│   ├── routes/
│   │   └── itemRoutes.js
│   ├── services/
│   │   └── itemService.js
│   ├── itemConstants.js
│   └── app.js
├── .gitignore
├── package.json
├── package-lock.json
├── postman_collection.json
├── README.md
└── server.js
```

## API Endpoint'leri

| Metot | Endpoint | Açıklama |
|-------|----------|----------|
| GET | /items | Tüm kaynakları listeler. |
| GET | /items/:id | Belirli bir kaynağı getirir. |
| GET | /items/search?keyword=... | Başlık ve açıklamada arama yapar. |
| GET | /items/assignee/:assignee | Sorumlu kişiye göre listeler. |
| POST | /items | Yeni kaynak oluşturur. |
| PUT | /items/:id | Mevcut kaynağı günceller. |
| DELETE | /items/:id | Kaynağı siler. |

## Veri Modeli

| Alan | Veri Tipi | Açıklama |
|------|-----------|----------|
| id | String | Benzersiz UUID |
| title | String | Zorunlu, en az 3 karakter |
| description | String | Zorunlu, en az 5 karakter |
| status | String | available, borrowed, archived |
| priority | String | low, medium, high |
| assignee | String | Zorunlu, sorumlu kişi |
| createdAt | String | Oluşturulma tarihi (ISO) |
| updatedAt | String | Güncellenme tarihi (ISO) |

Varsayılan status değeri `available` olarak belirlenmiştir.
ID ve tarih alanları sistem tarafından oluşturulur.

## Örnek API İstekleri

### Tüm Kaynakları Listeleme

```http
GET /items
```

### Yeni Kaynak Oluşturma

```http
POST /items
Content-Type: application/json
```

```json
{
  "title": "Node.js Rehberi",
  "description": "Backend geliştirme eğitim kaynağı.",
  "priority": "high",
  "assignee": "Ahmet Yılmaz"
}
```

Başarılı işlem sonucunda 201 Created yanıtı döner.

### Kaynak Güncelleme

```http
PUT /items/:id
Content-Type: application/json
```

```json
{
  "title": "Node.js Rehberi",
  "description": "Güncellenmiş eğitim kaynağı.",
  "status": "borrowed",
  "priority": "medium",
  "assignee": "Mehmet Kaya"
}
```

### Kaynak Silme

```http
DELETE /items/:id
```

`:id` yerine işlem yapılacak kaynağın ID değeri yazılmalıdır.

### Arama

```http
GET /items/search?keyword=clean
```

### Sorumluya Göre Listeleme

```http
GET /items/assignee/Ahmet%20Y%C4%B1lmaz
```

### Filtreleme

```http
GET /items?status=available&priority=high
```

### Sıralama

Artan tarih sıralaması:

```http
GET /items?sort=createdAt
```

Azalan tarih sıralaması:

```http
GET /items?sort=-createdAt
```

### Sayfalama

```http
GET /items?page=1&limit=10
```

Varsayılan sayfa numarası 1, sayfa başına kayıt sayısı 10'dur.

Filtreleme, sıralama ve sayfalama birlikte kullanılabilir:

```http
GET /items?status=available&priority=high&sort=-createdAt&page=1&limit=5
```

### Örnek Sayfalama Yanıtı

Başlangıçtaki 6 kayıt için:

```json
{
  "page": 1,
  "limit": 10,
  "totalItems": 6,
  "totalPages": 1
}
```

Bu bilgiler listeleme yanıtındaki `pagination` alanında yer alır.

## HTTP Durum Kodları

| Kod | Açıklama |
|-----|----------|
| 200 OK | İşlem başarıyla tamamlandı. |
| 201 Created | Yeni kaynak oluşturuldu. |
| 400 Bad Request | Geçersiz veya eksik veri gönderildi. |
| 404 Not Found | Kaynak veya endpoint bulunamadı. |
| 500 Internal Server Error | Sunucu tarafında hata oluştu. |

## Hata Yönetimi

Uygulamada merkezi hata yönetimi kullanılmaktadır.
Hatalar standart JSON formatında döndürülür.

Örnek hata yanıtı:

```json
{
  "success": false,
  "message": "Kayıt bulunamadı."
}
```

## Loglama

Tamamlanan HTTP isteklerinin metodu, URL'i, durum kodu
ve ISO zaman damgası terminale ve logs/access.log
dosyasına kaydedilir.

Örnek:

```text
[2026-12-09T18:00:00.000Z] GET /items - 200
```

## Mimari ve Veri Depolama

Proje katmanlı mimari yaklaşımıyla geliştirilmiştir.

Route -> Controller -> Service -> Repository -> JSON

Her katman kendi sorumluluğuna sahiptir.
Separation of Concerns, SOLID ve DRY prensipleri
gözetilerek geliştirme yapılmıştır.

Veri yazma işlemleri sıraya alınarak gerçekleştirilir.
Veriler önce geçici dosyaya yazılır, ardından asıl
JSON dosyası değiştirilir.

Bu yapı tek bir Node.js sunucu süreci için tasarlanmıştır.

## Postman Test Ekran Görüntüleri

### Kayıt Oluşturma — POST (201 Created)
![Create](./assets/create.jpg)

### Tüm Kayıtları Listeleme — GET (200 OK)
![Get All](./assets/gelall.jpg)

### Kayıt Detayı — GET (200 OK)
![Get By ID](./assets/getbyid.jpg)

### Kayıt Güncelleme — PUT (200 OK)
![Update](./assets/update.jpg)

### Kayıt Silme — DELETE (200 OK)
![Delete](./assets/delete.jpg)

### Arama — GET (200 OK)
![Search](./assets/search.jpg)

### Filtreleme — GET (200 OK)
![Filter](./assets/filter.jpg)

### Kayıt Bulunamadı — 404 Not Found
![Not Found](./assets/kayit_bulunamadi.jpg)

### Veri Doğrulama — 400 Bad Request
![Validation](./assets/validation.jpg)
