import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocuments = os.getDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocuments = os.postDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsId = os.getDocumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDocumentsId = os.deleteDocumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDocumentsId = os.patchDocumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsIdDownload = os.getDocumentsIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
