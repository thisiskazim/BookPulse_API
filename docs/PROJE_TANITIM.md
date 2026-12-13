# BookPulse — Dijital Kütüphane ve Kaynak Takip REST API

## 1. Projenin Amacı

BookPulse, bir kurum veya ekip içerisinde bulunan kitapların,
eğitim materyallerinin ve diğer kaynakların yönetilmesini
sağlayan bir REST API uygulamasıdır.

Projenin temel amacı, Node.js ve Express.js eğitimi kapsamında
edinilen backend geliştirme becerilerini uygulamalı olarak
kullanmak ve sürdürülebilir bir API geliştirmektir.

Uygulama, kaynakların durumlarının, öncelik seviyelerinin
ve sorumlu kişilerinin merkezi olarak takip edilmesini sağlar.

## 2. Proje Senaryosu

Bir yazılım ekibinin çalışanlarına sunduğu teknik kitaplar
ve eğitim kaynakları bulunmaktadır. Bu kaynakların kimden
sorumlu olduğu, kullanım durumu ve öncelik seviyesi gibi
bilgilerin düzenli olarak takip edilmesi gerekmektedir.

BookPulse sayesinde ekip üyeleri:

- Yeni kaynak kaydı oluşturabilir.
- Mevcut kaynakları listeleyebilir.
- Kaynakların bilgilerini güncelleyebilir.
- Artık kullanılmayan kayıtları silebilir.
- Başlık ve açıklamaya göre arama yapabilir.
- Belirli bir kişiye ait kaynakları görüntüleyebilir.
- Kaynakları durum ve öncelik seviyesine göre filtreleyebilir.
- Kayıtları tarih sırasına göre listeleyebilir.

Listeleme işlemlerinde sayfalama desteği bulunmaktadır.

## 3. Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
|---|---|
| Node.js | Sunucu tarafında JavaScript çalıştırılması |
| Express.js | REST API ve middleware yönetimi |
| JavaScript | Uygulama geliştirme |
| JSON | Kalıcı veri depolama |
| File System | Dosya okuma ve yazma işlemleri |
| Crypto | Benzersiz kayıt ID'lerinin oluşturulması |
| Postman | API endpoint'lerinin test edilmesi |

## 4. Veri Modeli

Uygulamadaki her kaynak aşağıdaki alanlardan oluşmaktadır.

| Alan | Açıklama |
|---|---|
| id | Benzersiz kayıt kimliği (UUID) |
| title | Kaynak başlığı, en az 3 karakter |
| description | Kaynak açıklaması, en az 5 karakter |
| status | Kaynağın mevcut durumu |
| priority | Kaynağın öncelik seviyesi |
| assignee | Kaynaktan sorumlu kişi |
| createdAt | Kaydın oluşturulma tarihi |
| updatedAt | Kaydın son güncellenme tarihi |

Kaynak durumları:

- available: Kullanıma hazır.
- borrowed: Ödünç alınmış.
- archived: Arşivlenmiş.

Öncelik seviyeleri low, medium ve high olarak belirlenmiştir.

Yeni oluşturulan kaynakların varsayılan durumu available'dır.
ID ve tarih alanları sistem tarafından otomatik oluşturulur.

## 5. Proje Mimarisi

Uygulama, sorumlulukların birbirinden ayrıldığı katmanlı
bir mimari kullanılarak geliştirilmiştir.

```text
HTTP Request
     |
     v
Middleware
     |
     v
Route
     |
     v
Controller
     |
     v
Service
     |
     v
Repository
     |
     v
items.json
```

### Katmanların Sorumlulukları

- Route: HTTP isteklerini ilgili controller fonksiyonuna yönlendirir.
- Controller: İstek verilerini alır ve HTTP yanıtlarını oluşturur.
- Service: Uygulamanın iş mantığını ve kaynak işlemlerini yönetir.
- Repository: JSON dosyasına veri okuma ve yazma işlemlerini gerçekleştirir.
- Middleware: Veri doğrulama, loglama ve hata yönetimini sağlar.

Geliştirme sürecinde Separation of Concerns, SOLID ve DRY
prensipleri gözetilmiştir. Katmanların sorumlulukları ayrılmış,
tekrar eden kodlar ortak fonksiyonlarda ve sabitlerde toplanmıştır.

## 6. Middleware ve Hata Yönetimi

### Validation Middleware

Kaynak oluşturma ve güncelleme işlemlerinde zorunlu alanları,
veri tiplerini ve izin verilen değerleri kontrol eder.
Geçersiz isteklerde 400 Bad Request yanıtı döndürülür.

### Logger Middleware

Tamamlanan HTTP isteklerinin metodu, URL bilgisi, durum kodu
ve ISO zaman damgası terminale ve access.log dosyasına yazılır.

### Merkezi Hata Yönetimi

Uygulamada oluşan hatalar merkezi bir middleware üzerinden
yönetilir. Hata yanıtları standart JSON formatında döndürülür.

Sunucu kaynaklı hataların teknik detayları istemciye gösterilmez.

## 7. Veri Depolama

Uygulamada harici bir veritabanı kullanılmamaktadır.
Kaynak kayıtları data/items.json dosyasında saklanmaktadır.

Başlangıçta altı örnek kaynak kaydı bulunmaktadır.

Dosya işlemleri asenkron olarak gerçekleştirilir. Veri kaybı
riskini azaltmak amacıyla yazma işlemleri sıraya alınır.
Yeni veriler önce geçici bir dosyaya yazılır, ardından
asıl veri dosyası değiştirilir.

Bu yapı tek bir Node.js sunucu süreci için tasarlanmıştır.

## 8. Test Süreci ve Sonuç

Uygulamanın endpoint'leri Postman kullanılarak test edilmiştir.

Test sürecinde CRUD işlemleri, arama, filtreleme, sıralama,
sayfalama, veri doğrulama ve hata senaryoları kontrol edilmiştir.
Sunucu yeniden başlatılarak verilerin kalıcılığı doğrulanmıştır.

Proje kapsamında REST API geliştirme, asenkron programlama,
dosya yönetimi, middleware kullanımı, HTTP durum kodları,
katmanlı mimari ve merkezi hata yönetimi konularında
uygulamalı deneyim kazanılmıştır.

Sonuç olarak BookPulse, belirlenen gereksinimleri karşılayan,
okunabilir, geliştirilebilir ve sürdürülebilir bir REST API
uygulaması olarak tamamlanmıştır.