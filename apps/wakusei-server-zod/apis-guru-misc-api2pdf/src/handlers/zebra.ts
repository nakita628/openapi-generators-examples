import { os } from '@orpc/server'
import * as z from 'zod'

export const getZebra = os
  .route({
    method: 'GET',
    path: '/zebra',
    tags: ['ZXING (Zebra Crossing) Bar Codes'],
    summary: 'Generate bar codes and QR codes with ZXING.',
    description:
      'See full list of options and documentation [here](https://www.api2pdf.com/documentation/advanced-options-zxing-zebra-crossing-barcodes/)\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/zebra?format={format}&apikey={YourApiKey}&value={YourText} ``` ',
    successDescription: 'An image of the generated barcode or QR code',
  })
  .input(
    z.object({
      format: z.string(),
      value: z.string(),
      showlabel: z.stringbool().exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
