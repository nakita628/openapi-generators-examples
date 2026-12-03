import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperationsSchemaChanges = os.getOperationsSchemaChanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOperationsSnapshot = os.postOperationsSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOperationsVote = os.postOperationsVote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOperationsCacheClear = os.postOperationsCacheClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOperationsDbCompact = os.postOperationsDbCompact.handler(async ({ input }) => { throw new Error('Not implemented') })
