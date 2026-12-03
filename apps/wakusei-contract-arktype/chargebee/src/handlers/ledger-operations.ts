import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLedgerOperationsReleaseAuthorization =
  os.postLedgerOperationsReleaseAuthorization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLedgerOperationsCapture = os.postLedgerOperationsCapture.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLedgerOperationsAllocate = os.postLedgerOperationsAllocate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLedgerOperationsAuthorize = os.postLedgerOperationsAuthorize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLedgerOperations = os.getLedgerOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLedgerOperationsCaptureAuthorization =
  os.postLedgerOperationsCaptureAuthorization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLedgerOperationsLedgerOperationId = os.getLedgerOperationsLedgerOperationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
