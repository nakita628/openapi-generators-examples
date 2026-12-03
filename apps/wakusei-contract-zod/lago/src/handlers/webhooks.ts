import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooksPublicKey = os.getWebhooksPublicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksJsonPublicKey = os.getWebhooksJsonPublicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
