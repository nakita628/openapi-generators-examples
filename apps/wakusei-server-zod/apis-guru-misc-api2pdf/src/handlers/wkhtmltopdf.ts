import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiResponseSuccessSchema,
  WkHtmlToPdfHtmlToPdfRequestSchema,
  WkHtmlToPdfUrlToPdfRequestSchema,
} from '../components'

export const postWkhtmltopdfHtml = os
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
  .output(ApiResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWkhtmltopdfUrl = os
  .route({
    method: 'GET',
    path: '/wkhtmltopdf/url',
    tags: ['wkhtmltopdf'],
    summary: 'Convert URL to PDF',
    description:
      'Convert a URL or Web Page to PDF using WkHtmlToPdf on AWS Lambda. This GET request is for convenience and does not support advanced options. Use the POST request for more flexibility.\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/wkhtmltopdf/url?url={UrlToConvert}&apikey={YourApiKey} ``` ',
    successDescription: 'A PDF file or a JSON object depending on the `output` query parameter',
  })
  .input(z.object({ url: z.string(), output: z.string().exactOptional() }))
  .output(ApiResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWkhtmltopdfUrl = os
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
  .output(ApiResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
