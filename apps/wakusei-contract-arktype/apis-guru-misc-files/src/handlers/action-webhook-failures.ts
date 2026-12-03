import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postActionWebhookFailuresIdRetry = os.postActionWebhookFailuresIdRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
