import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      format: v.string(),
      value: v.string(),
      showlabel: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
