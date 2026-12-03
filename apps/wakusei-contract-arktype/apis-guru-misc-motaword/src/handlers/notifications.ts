import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postNotificationsSubscribe = os.postNotificationsSubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNotificationsUnsubscribe = os.postNotificationsUnsubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
