import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCaseExportCallbacks = os.getCaseExportCallbacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseExportCallbacksCaseExportCallbackId =
  os.getCaseExportCallbacksCaseExportCallbackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseExportCaseId = os.getCaseExportCaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
