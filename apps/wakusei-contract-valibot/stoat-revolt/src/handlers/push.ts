import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPushSubscribe = os.postPushSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPushUnsubscribe = os.postPushUnsubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
