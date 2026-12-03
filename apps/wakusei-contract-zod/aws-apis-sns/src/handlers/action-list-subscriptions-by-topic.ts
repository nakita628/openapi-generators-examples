import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListSubscriptionsByTopic = os.getActionListSubscriptionsByTopic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListSubscriptionsByTopic = os.postActionListSubscriptionsByTopic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
