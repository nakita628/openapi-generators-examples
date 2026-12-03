import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiPdf = os.getApiPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPdfPdfconcat = os.postApiPdfPdfconcat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPdfPdftoimage = os.postApiPdfPdftoimage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPdfPdfwritestring = os.postApiPdfPdfwritestring.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPdfWkhtmltopdf = os.postApiPdfWkhtmltopdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPdfXslfo = os.postApiPdfXslfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPdfXslfowithtransform = os.postApiPdfXslfowithtransform.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
