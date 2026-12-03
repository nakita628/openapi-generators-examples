import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocumentSplits = os.getDocumentSplits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentSplits = os.postDocumentSplits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentSplitsDocumentSplitId = os.getDocumentSplitsDocumentSplitId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
