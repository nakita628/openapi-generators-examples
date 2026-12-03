import { oc } from '@orpc/contract'
import {
  FoRequestDtoSchema,
  FoTransformRequestDtoSchema,
  ImageResponseDtoSchema,
  PdfConcatenationRequestDtoSchema,
  PdfResponseDtoSchema,
  PdfToImageRequestDtoSchema,
  PdfWriteStringRequestDtoSchema,
  WkHtmlToPdfRequestDtoSchema,
} from './components'

export const contract = {
  getApiPdf: oc.route({
    method: 'GET',
    path: '/api/pdf',
    tags: ['Pdf'],
    summary: 'Basic method to verify api is up and running',
  }),
  postApiPdfPdfconcat: oc
    .route({
      method: 'POST',
      path: '/api/pdf/pdfconcat',
      tags: ['Pdf'],
      summary: 'Concatenate multiple pdf files into single pdf file..',
      successDescription:
        'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
    })
    .input(PdfConcatenationRequestDtoSchema)
    .output(PdfResponseDtoSchema),
  postApiPdfPdftoimage: oc
    .route({
      method: 'POST',
      path: '/api/pdf/pdftoimage',
      tags: ['Pdf'],
      summary: 'Generate an image of to provided pdf file',
      successDescription:
        'Generate an image of the provided pdf file. Either the image file directly or serialized as Json if Accept-header is set to application/json',
    })
    .input(PdfToImageRequestDtoSchema)
    .output(ImageResponseDtoSchema),
  postApiPdfPdfwritestring: oc
    .route({
      method: 'POST',
      path: '/api/pdf/pdfwritestring',
      tags: ['Pdf'],
      summary: 'Write text on a page in a pdf document.',
      successDescription:
        'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
    })
    .input(PdfWriteStringRequestDtoSchema)
    .output(PdfResponseDtoSchema),
  postApiPdfWkhtmltopdf: oc
    .route({
      method: 'POST',
      path: '/api/pdf/wkhtmltopdf',
      tags: ['Pdf'],
      summary: 'Generate pdf file from url using the excellent tool wkhtmltopdf.',
      successDescription:
        'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
    })
    .input(WkHtmlToPdfRequestDtoSchema)
    .output(PdfResponseDtoSchema),
  postApiPdfXslfo: oc
    .route({
      method: 'POST',
      path: '/api/pdf/xslfo',
      tags: ['Pdf'],
      summary: 'Create pdf-file from complete XSL-FO document.',
      successDescription:
        'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
    })
    .input(FoRequestDtoSchema)
    .output(PdfResponseDtoSchema),
  postApiPdfXslfowithtransform: oc
    .route({
      method: 'POST',
      path: '/api/pdf/xslfowithtransform',
      tags: ['Pdf'],
      summary: 'Create pdf-file from transforming xml document with Xsl-Fo transform document.',
      successDescription:
        'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
    })
    .input(FoTransformRequestDtoSchema)
    .output(PdfResponseDtoSchema),
}
