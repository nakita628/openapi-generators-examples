import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetIdentityNotificationTopic =
  os.getActionSetIdentityNotificationTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSetIdentityNotificationTopic =
  os.postActionSetIdentityNotificationTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
