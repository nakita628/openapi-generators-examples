import { os } from '@orpc/server'
import { ApiResponseSuccessSchema, LibreOfficeConvertRequestSchema } from '../components'

export const postLibreofficeConvert = os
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
  .output(ApiResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
