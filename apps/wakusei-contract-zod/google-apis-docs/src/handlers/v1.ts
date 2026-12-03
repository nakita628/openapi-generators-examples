import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Documents = os.postV1Documents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DocumentsDocumentId = os.getV1DocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DocumentsDocumentIdBatchUpdate = os.postV1DocumentsDocumentIdBatchUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
