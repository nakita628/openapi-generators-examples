import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocuments = os.getDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocuments = os.postDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsId = os.getDocumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsIdCancel = os.postDocumentsIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsIdCreateFromProforma = os.postDocumentsIdCreateFromProforma.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsIdDownload = os.getDocumentsIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsIdOnlineSzamla = os.getDocumentsIdOnlineSzamla.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsIdPayments = os.getDocumentsIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDocumentsIdPayments = os.putDocumentsIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDocumentsIdPayments = os.deleteDocumentsIdPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsIdPublicUrl = os.getDocumentsIdPublicUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsIdSend = os.postDocumentsIdSend.handler(async ({ input }) => { throw new Error('Not implemented') })
