import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActivitySession = os.getActivitySession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActivityWebhooks = os.getActivityWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
