import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConfigsNotificationsEvents = os.getConfigsNotificationsEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConfigsNotificationsEventsEventName =
  os.postConfigsNotificationsEventsEventName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConfigsNotificationsEventsEventName =
  os.putConfigsNotificationsEventsEventName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConfigsNotificationsEventsEventName =
  os.deleteConfigsNotificationsEventsEventName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigsPublicKey = os.getConfigsPublicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
