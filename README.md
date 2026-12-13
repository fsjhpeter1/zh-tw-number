# zh-tw-number

Convert between Arabic numerals and Traditional Chinese numerals
(零一二三…十百千萬億兆), for forms, receipts, and school projects in Taiwan.

## Usage

```js
import { toChinese, fromChinese } from 'zh-tw-number';
toChinese(12345);            // '一萬二千三百四十五'
fromChinese('一萬二千三百四十五'); // 12345
```

## Test

```bash
npm test
```

## License

MIT
