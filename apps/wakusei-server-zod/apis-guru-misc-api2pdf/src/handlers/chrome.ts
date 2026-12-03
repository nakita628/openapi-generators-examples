import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiResponseSuccessSchema,
  ChromeHtmlToPdfRequestSchema,
  ChromeUrlToPdfRequestSchema,
} from '../components'

export const postChromeHtml = os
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
  .output(ApiResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChromeUrl = os
  .route({
    method: 'GET',
    path: '/chrome/url',
    tags: ['Headless Chrome'],
    summary: 'Convert URL to PDF',
    description:
      'Convert a URL or Web Page to PDF using Headless Chrome on AWS Lambda. This GET request is for convenience and does not support advanced options. Use the POST request for more flexibility.\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/chrome/url?url={UrlToConvert}&apikey={YourApiKey} ``` ',
    successDescription: 'A PDF file or a JSON object depending on the `output` query parameter',
  })
  .input(z.object({ url: z.string(), output: z.string().exactOptional() }))
  .output(ApiResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChromeUrl = os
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
  .output(ApiResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
