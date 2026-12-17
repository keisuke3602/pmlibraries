// Amazon Associates links point at the pmlibraries tracking ID, so earnings from
// this site can be told apart in the Associates reports. amzn.to short links carry
// the tag they were made with, so each one is replaced with its full Amazon URL.
export const AMAZON_TAG = 'pmlibrary-22';

const shortLinks = {
  // Cracking the PM Career: was an amazon.com link; readers buy from amazon.co.jp.
  'https://amzn.to/3ydnXKU': 'https://www.amazon.co.jp/dp/0984782893?tag=pmlibrary-22',
  'https://amzn.to/38OCUKg': 'https://www.amazon.co.jp/-/e/B002CB2SDC?tag=pmlibrary-22',
  'https://amzn.to/38QoARy': 'https://www.amazon.co.jp/-/e/B00IJ83UZW?tag=pmlibrary-22',
  'https://amzn.to/39A6fIK': 'https://www.amazon.co.jp/dp/B00MTL340G?tag=pmlibrary-22',
  'https://amzn.to/39w8Y61': 'https://www.amazon.co.jp/dp/0393329887?tag=pmlibrary-22',
  'https://amzn.to/3CgYqTI': 'https://www.amazon.co.jp/dp/4478112134?tag=pmlibrary-22',
  'https://amzn.to/3GM9b14': 'https://www.amazon.co.jp/dp/B009ILGWS6?tag=pmlibrary-22',
  'https://amzn.to/3GOpKt2': 'https://www.amazon.co.jp/-/e/B001H6GSHK?tag=pmlibrary-22',
  'https://amzn.to/3Hw5exI': 'https://www.amazon.co.jp/dp/B06XKNHGN1?tag=pmlibrary-22',
  'https://amzn.to/3L4AzcD': 'https://www.amazon.co.jp/dp/B00OCGT0HM?tag=pmlibrary-22',
  'https://amzn.to/3MVgxk9': 'https://www.amazon.co.jp/dp/4884970233?tag=pmlibrary-22',
  'https://amzn.to/3MZ33UO': 'https://www.amazon.co.jp/dp/B07VC4N5HW?tag=pmlibrary-22',
  'https://amzn.to/3NQHQgr': 'https://www.amazon.co.jp/-/e/B000APBO2I?tag=pmlibrary-22',
  'https://amzn.to/3NQJj6C': 'https://www.amazon.co.jp/s?i=digital-text&rh=p_27:%E3%82%B8%E3%82%A7%E3%83%BC%E3%83%A0%E3%82%BA%E3%83%BB%E3%83%AF%E3%83%83%E3%83%88&s=relevancerank&text=%E3%82%B8%E3%82%A7%E3%83%BC%E3%83%A0%E3%82%BA%E3%83%BB%E3%83%AF%E3%83%83%E3%83%88&tag=pmlibrary-22',
  'https://amzn.to/3NZOsK7': 'https://www.amazon.co.jp/dp/B07VC4N5HW?tag=pmlibrary-22',
  'https://amzn.to/3Nnpmoc': 'https://www.amazon.co.jp/-/e/B07WRD638N?tag=pmlibrary-22',
  'https://amzn.to/3O0aYlZ': 'https://www.amazon.co.jp/dp/B00KKN3JAK?tag=pmlibrary-22',
  'https://amzn.to/3OgiybM': 'https://www.amazon.co.jp/dp/B01LKZZ5PI?tag=pmlibrary-22',
  'https://amzn.to/3Oiamb9': 'https://www.amazon.co.jp/dp/B0814STTHV?tag=pmlibrary-22',
  'https://amzn.to/3OoNdUf': 'https://www.amazon.co.jp/dp/B00NQ3QONK?tag=pmlibrary-22',
  'https://amzn.to/3QbAWVh': 'https://www.amazon.co.jp/-/e/B07Z8SBPRD?tag=pmlibrary-22',
  'https://amzn.to/3QqE7bE': 'https://www.amazon.co.jp/dp/B0081BE4NY?tag=pmlibrary-22',
  'https://amzn.to/3Qtf2wv': 'https://www.amazon.co.jp/dp/4822242633?tag=pmlibrary-22',
  'https://amzn.to/3VJEr6y': 'https://www.amazon.co.jp/dp/B08BZXPTGJ?tag=pmlibrary-22',
  'https://amzn.to/3WTASMa': 'https://www.amazon.co.jp/dp/B073Z7XL5D?tag=pmlibrary-22',
  'https://amzn.to/3ZkY6Nw': 'https://www.amazon.co.jp/dp/B07RYT4895?tag=pmlibrary-22',
  'https://amzn.to/3Zsl3xW': 'https://www.amazon.co.jp/dp/4839951772?tag=pmlibrary-22',
  'https://amzn.to/3amPpgk': 'https://www.amazon.co.jp/-/e/B0929BT43C?tag=pmlibrary-22',
  'https://amzn.to/3aq1nWN': 'https://www.amazon.co.jp/-/e/B077GWNBJS?tag=pmlibrary-22',
  'https://amzn.to/3dVha1R': 'https://www.amazon.co.jp/dp/4596551227?tag=pmlibrary-22',
  'https://amzn.to/3eKz1VU': 'https://www.amazon.co.jp/dp/B01M5BV2G3?tag=pmlibrary-22',
  'https://amzn.to/3hPzQSH': 'https://www.amazon.co.jp/dp/4839951772?tag=pmlibrary-22',
  'https://amzn.to/3mZgTff': 'https://www.amazon.co.jp/dp/B07DRPGGQ7?tag=pmlibrary-22',
  'https://amzn.to/3mca5uc': 'https://www.amazon.co.jp/-/e/B00HJ8021I?tag=pmlibrary-22',
  'https://amzn.to/3tEivik': 'https://www.amazon.co.jp/dp/4798100234?tag=pmlibrary-22',
  'https://amzn.to/3tJ4XSt': 'https://www.amazon.co.jp/dp/B01H1K8F5S?tag=pmlibrary-22',
  'https://amzn.to/3vj677O': 'https://www.amazon.co.jp/dp/4839951772?tag=pmlibrary-22',
  'https://amzn.to/3xBAirx': 'https://www.amazon.co.jp/dp/B00OCGT0HM?tag=pmlibrary-22',
  'https://amzn.to/3xD2cDg': 'https://www.amazon.co.jp/dp/4532317673?tag=pmlibrary-22',
  'https://amzn.to/3xFFTNE': 'https://www.amazon.co.jp/dp/4839955557?tag=pmlibrary-22',
  'https://amzn.to/3xYg6RS': 'https://www.amazon.co.jp/dp/B06W2FYPZB?tag=pmlibrary-22',
  'https://amzn.to/3xdGRkS': 'https://www.amazon.co.jp/-/e/B000APPD3Y?tag=pmlibrary-22',
  'https://amzn.to/3xzNrBh': 'https://www.amazon.co.jp/dp/B08HZ5XY7X?tag=pmlibrary-22',
  'https://amzn.to/3yCWBPy': 'https://www.amazon.co.jp/dp/B00OCGT0HM?tag=pmlibrary-22',
  'https://amzn.to/3zDGP7I': 'https://www.amazon.co.jp/dp/4596551227?tag=pmlibrary-22',
  'https://amzn.to/3zF0eoN': 'https://www.amazon.co.jp/dp/B07YTDCXF3?tag=pmlibrary-22',
  'https://amzn.to/3zIAGHj': 'https://www.amazon.co.jp/dp/B0814STTHV?tag=pmlibrary-22',
  'https://amzn.to/3zga68f': 'https://www.amazon.co.jp/-/e/B00J0W47NA?tag=pmlibrary-22',
};

// Rewrites amzn.to links and the tag of amazon.co.jp links in a block of text.
export function retagAmazon(text) {
  return text
    .replace(/https?:\/\/amzn\.to\/[A-Za-z0-9]+/g, (u) => shortLinks[u.replace(/^http:/, 'https:')] ?? u)
    .replace(/(https:\/\/www\.amazon\.co\.jp\/[^\s)"'<>]*?[?&](?:amp;)?tag=)keiwatanabe\d+-22/g, `$1${AMAZON_TAG}`);
}
