import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMobilePushTestNotification = os.postMobilePushTestNotification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMobilePushE2eeTestNotification = os.postMobilePushE2eeTestNotification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMobilePushRegister = os.postMobilePushRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
