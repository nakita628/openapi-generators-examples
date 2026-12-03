import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSendBounce = os.getActionSendBounce.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSendBounce = os.postActionSendBounce.handler(async ({ input }) => { throw new Error('Not implemented') })
