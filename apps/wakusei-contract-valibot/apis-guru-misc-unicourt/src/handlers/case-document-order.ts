import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putCaseDocumentOrder = os.putCaseDocumentOrder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseDocumentOrderCallbacks = os.getCaseDocumentOrderCallbacks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId =
  os.getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId.handler(async ({ input }) => { throw new Error('Not implemented') })
