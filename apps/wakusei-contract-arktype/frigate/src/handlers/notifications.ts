import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationsPubkey = os.getNotificationsPubkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationsRegister = os.postNotificationsRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
