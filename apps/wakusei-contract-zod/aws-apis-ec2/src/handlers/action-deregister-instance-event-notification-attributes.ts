import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeregisterInstanceEventNotificationAttributes =
  os.getActionDeregisterInstanceEventNotificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeregisterInstanceEventNotificationAttributes =
  os.postActionDeregisterInstanceEventNotificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
