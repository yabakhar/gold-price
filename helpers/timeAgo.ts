import { Timestamp } from "firebase/firestore";

function pluralizeArabic(value: number, unit: string) {
  switch (unit) {
    case "second":
      if (value === 1) return "ثانية واحدة";
      if (value === 2) return "ثانيتين";
      if (value <= 10) return `${value} ثواني`;
      return `${value} ثانية`;
    case "minute":
      if (value === 1) return "دقيقة واحدة";
      if (value === 2) return "دقيقتين";
      if (value <= 10) return `${value} دقائق`;
      return `${value} دقيقة`;
    case "hour":
      if (value === 1) return "ساعة واحدة";
      if (value === 2) return "ساعتين";
      if (value <= 10) return `${value} ساعات`;
      return `${value} ساعة`;
    case "day":
      if (value === 1) return "يوم واحد";
      if (value === 2) return "يومين";
      if (value <= 10) return `${value} أيام`;
      return `${value} يوم`;
    case "week":
      if (value === 1) return "أسبوع واحد";
      if (value === 2) return "أسبوعين";
      if (value <= 10) return `${value} أسابيع`;
      return `${value} أسبوع`;
    case "month":
      if (value === 1) return "شهر واحد";
      if (value === 2) return "شهرين";
      if (value <= 10) return `${value} أشهر`;
      return `${value} شهر`;
    case "year":
      if (value === 1) return "سنة واحدة";
      if (value === 2) return "سنتين";
      if (value <= 10) return `${value} سنوات`;
      return `${value} سنة`;
    default:
      return "";
  }
}

export function TimeAgo(input: Date | Timestamp | string): string {
  const date =
    input instanceof Timestamp
      ? input.toDate()
      : input instanceof Date
      ? input
      : new Date(input);

  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60)
    return `تم التحديث منذ ${pluralizeArabic(seconds, "second")}`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60)
    return `تم التحديث منذ ${pluralizeArabic(minutes, "minute")}`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `تم التحديث منذ ${pluralizeArabic(hours, "hour")}`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `تم التحديث منذ ${pluralizeArabic(days, "day")}`;
  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `تم التحديث منذ ${pluralizeArabic(weeks, "week")}`;
  const months = Math.floor(days / 30);
  if (months < 12) return `تم التحديث منذ ${pluralizeArabic(months, "month")}`;
  const years = Math.floor(days / 365);
  return `تم التحديث منذ ${pluralizeArabic(years, "year")}`;
}
