import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
