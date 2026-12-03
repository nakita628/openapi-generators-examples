import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkingState = os.getWorkingState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkingState = os.postWorkingState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkingStateId = os.getWorkingStateId.handler(async ({ input }) => { throw new Error('Not implemented') })
