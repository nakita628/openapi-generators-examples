import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSignalEvaluate = os.postSignalEvaluate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSignalSchedule = os.postSignalSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSignalDecisionReport = os.postSignalDecisionReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSignalReturnReport = os.postSignalReturnReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSignalPrepare = os.postSignalPrepare.handler(async ({ input }) => { throw new Error('Not implemented') })
