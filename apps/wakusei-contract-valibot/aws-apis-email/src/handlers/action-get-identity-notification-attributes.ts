import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetIdentityNotificationAttributes =
  os.getActionGetIdentityNotificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetIdentityNotificationAttributes =
  os.postActionGetIdentityNotificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
