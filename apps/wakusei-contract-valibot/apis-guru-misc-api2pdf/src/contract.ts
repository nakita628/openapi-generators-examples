import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ApiResponseSuccessSchema,
  ChromeHtmlToPdfRequestSchema,
  ChromeUrlToPdfRequestSchema,
  LibreOfficeConvertRequestSchema,
  MergeRequestSchema,
  WkHtmlToPdfHtmlToPdfRequestSchema,
  WkHtmlToPdfUrlToPdfRequestSchema,
} from './components'

export const contract = {
  postChromeHtml: oc
    .route({
      method: 'POST',
      path: '/chrome/html',
      tags: ['Headless Chrome'],
      summary: 'Convert raw HTML to PDF',
      description:
        'Convert HTML to a PDF using Headless Chrome on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      successDescription: 'A JSON object containing the url to the PDF and other meta data',
    })
    .input(ChromeHtmlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema),
  getChromeUrl: oc
    .route({
      method: 'GET',
      path: '/chrome/url',
      tags: ['Headless Chrome'],
      summary: 'Convert URL to PDF',
      description:
        'Convert a URL or Web Page to PDF using Headless Chrome on AWS Lambda. This GET request is for convenience and does not support advanced options. Use the POST request for more flexibility.\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/chrome/url?url={UrlToConvert}&apikey={YourApiKey} ``` ',
      successDescription: 'A PDF file or a JSON object depending on the `output` query parameter',
    })
    .input(v.object({ url: v.string(), output: v.optional(v.string()) }))
    .output(ApiResponseSuccessSchema),
  postChromeUrl: oc
    .route({
      method: 'POST',
      path: '/chrome/url',
      tags: ['Headless Chrome'],
      summary: 'Convert URL to PDF',
      description:
        'Convert a URL or Web Page to PDF using Headless Chrome on AWS Lambda..\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      successDescription: 'A JSON object containing the url to the PDF and other meta data',
    })
    .input(ChromeUrlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema),
  postLibreofficeConvert: oc
    .route({
      method: 'POST',
      path: '/libreoffice/convert',
      tags: ['LibreOffice'],
      summary: 'Convert office document or image to PDF',
      description:
        'Convert an office document (Word, Excel, Powerpoint) or an image (jpg, gif, png) to a PDF using LibreOffice on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      successDescription: 'A JSON object containing the url to the PDF and other meta data',
    })
    .input(LibreOfficeConvertRequestSchema)
    .output(ApiResponseSuccessSchema),
  postMerge: oc
    .route({
      method: 'POST',
      path: '/merge',
      tags: ['Merge / Combine Pdfs'],
      summary: 'Merge multiple PDFs together',
      description:
        'Merge two or more PDFs together on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      successDescription: 'A JSON object containing the url to the PDF and other meta data',
    })
    .input(MergeRequestSchema)
    .output(ApiResponseSuccessSchema),
  postWkhtmltopdfHtml: oc
    .route({
      method: 'POST',
      path: '/wkhtmltopdf/html',
      tags: ['wkhtmltopdf'],
      summary: 'Convert raw HTML to PDF',
      description:
        'Convert HTML to a PDF using WkHtmlToPdf on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      successDescription: 'A JSON object containing the url to the PDF and other meta data',
    })
    .input(WkHtmlToPdfHtmlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema),
  getWkhtmltopdfUrl: oc
    .route({
      method: 'GET',
      path: '/wkhtmltopdf/url',
      tags: ['wkhtmltopdf'],
      summary: 'Convert URL to PDF',
      description:
        'Convert a URL or Web Page to PDF using WkHtmlToPdf on AWS Lambda. This GET request is for convenience and does not support advanced options. Use the POST request for more flexibility.\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/wkhtmltopdf/url?url={UrlToConvert}&apikey={YourApiKey} ``` ',
      successDescription: 'A PDF file or a JSON object depending on the `output` query parameter',
    })
    .input(v.object({ url: v.string(), output: v.optional(v.string()) }))
    .output(ApiResponseSuccessSchema),
  postWkhtmltopdfUrl: oc
    .route({
      method: 'POST',
      path: '/wkhtmltopdf/url',
      tags: ['wkhtmltopdf'],
      summary: 'Convert URL to PDF',
      description:
        'Convert a URL or Web Page to PDF using WkHtmlToPdf on AWS Lambda..\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      successDescription: 'A JSON object containing the url to the PDF and other meta data',
    })
    .input(WkHtmlToPdfUrlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema),
  getZebra: oc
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
    ),
}
