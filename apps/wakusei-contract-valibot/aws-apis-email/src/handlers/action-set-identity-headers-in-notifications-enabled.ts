import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetIdentityHeadersInNotificationsEnabled =
  os.getActionSetIdentityHeadersInNotificationsEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSetIdentityHeadersInNotificationsEnabled =
  os.postActionSetIdentityHeadersInNotificationsEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
