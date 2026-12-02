import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReceipts = os.getReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReceipts = os.postReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReceiptsTemplates = os.getReceiptsTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReceiptsId = os.getReceiptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putReceiptsId = os.putReceiptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putReceiptsIdCancel = os.putReceiptsIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putReceiptsIdUncancel = os.putReceiptsIdUncancel.handler(async ({ input }) => { throw new Error('Not implemented') })
