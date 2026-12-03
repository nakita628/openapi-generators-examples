import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putCaseUpdate = os.putCaseUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseUpdateCaseId = os.getCaseUpdateCaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
