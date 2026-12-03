import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postZulipOutgoingWebhook = os.postZulipOutgoingWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
