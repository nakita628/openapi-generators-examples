import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDocuments = os.postDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsChildObjectsId = os.getDocumentsChildObjectsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDocumentsCloneId = os.postDocumentsCloneId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsDocumentType = os.getDocumentsDocumentType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsDocumentTypeTypeIdTypeId = os.getDocumentsDocumentTypeTypeIdTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDocumentTypeId = os.getDocumentsDocumentTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDownloadId = os.getDocumentsDownloadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsId = os.getDocumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDocumentsId = os.deleteDocumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
