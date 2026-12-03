import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRegisterInstanceEventNotificationAttributes =
  os.getActionRegisterInstanceEventNotificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRegisterInstanceEventNotificationAttributes =
  os.postActionRegisterInstanceEventNotificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
