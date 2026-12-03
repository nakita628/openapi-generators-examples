import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeductions = os.getDeductions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeductions = os.postDeductions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeductionsDeductionId = os.getDeductionsDeductionId.handler(async ({ input }) => { throw new Error('Not implemented') })
