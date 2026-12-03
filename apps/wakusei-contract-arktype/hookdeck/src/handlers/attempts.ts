import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAttempts = os.getAttempts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAttemptsId = os.getAttemptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
