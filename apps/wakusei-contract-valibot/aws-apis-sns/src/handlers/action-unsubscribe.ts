import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUnsubscribe = os.getActionUnsubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUnsubscribe = os.postActionUnsubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
