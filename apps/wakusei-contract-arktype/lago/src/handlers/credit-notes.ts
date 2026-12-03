import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreditNotes = os.getCreditNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditNotes = os.postCreditNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreditNotesLagoId = os.getCreditNotesLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCreditNotesLagoId = os.putCreditNotesLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditNotesLagoIdDownload = os.postCreditNotesLagoIdDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditNotesLagoIdDownloadXml = os.postCreditNotesLagoIdDownloadXml.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditNotesEstimate = os.postCreditNotesEstimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCreditNotesLagoIdVoid = os.putCreditNotesLagoIdVoid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditNotesLagoIdMetadata = os.postCreditNotesLagoIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCreditNotesLagoIdMetadata = os.deleteCreditNotesLagoIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCreditNotesLagoIdMetadata = os.patchCreditNotesLagoIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCreditNotesLagoIdMetadataKey = os.deleteCreditNotesLagoIdMetadataKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
