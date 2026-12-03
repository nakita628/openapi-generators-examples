import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChecks = os.getChecks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChecks = os.postChecks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChecksChkId = os.getChecksChkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChecksChkId = os.deleteChecksChkId.handler(async ({ input }) => { throw new Error('Not implemented') })
