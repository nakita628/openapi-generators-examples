import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCobrandConfigNotificationsEvents = os.getCobrandConfigNotificationsEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCobrandConfigNotificationsEventsEventName =
  os.postCobrandConfigNotificationsEventsEventName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCobrandConfigNotificationsEventsEventName =
  os.putCobrandConfigNotificationsEventsEventName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCobrandConfigNotificationsEventsEventName =
  os.deleteCobrandConfigNotificationsEventsEventName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCobrandLogin = os.postCobrandLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCobrandLogout = os.postCobrandLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCobrandPublicKey = os.getCobrandPublicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
