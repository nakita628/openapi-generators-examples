import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthPoll = os.postAuthPoll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthStart = os.postAuthStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthValidate = os.getAuthValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
