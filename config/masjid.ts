export const MASJID_CONFIG = {
  name: "Masjid Al-Hidayah",
  address: "Johannesburg, South Africa",
  city: "Johannesburg",
  country: "South Africa",
  method: 2, // ISNA/MUI or similar for SA
  school: 1, // Hanafi

  // Iqamah offsets in minutes after Adhan
  iqamahOffsets: {
    Fajr: 20,
    Dhuhr: 15,
    Asr: 15,
    Maghrib: 10,
    Isha: 15,
  },

  contact: {
    phone: "+60 3-1234 5678",
    whatsapp: "+60112345678",
    email: "info@masjidhidayah.com",
  },

  bankDetails: {
    bankName: "Maybank",
    accountName: "Masjid Al-Hidayah",
    accountNumber: "5541 2345 6789",
  },

  socials: {
    facebook: "https://facebook.com/masjidhidayah",
    instagram: "https://instagram.com/masjidhidayah",
  },
};

export const PRAYER_NAMES: Record<string, string> = {
  Fajr: "Fajr",
  Sunrise: "Sunrise",
  Dhuhr: "Dhuhr",
  Asr: "Asr",
  Maghrib: "Maghrib",
  Isha: "Isha",
};

export const DISPLAY_PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
