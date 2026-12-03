import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMessenger = os.postMessenger.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessengerExternalId = os.getMessengerExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMessengerExternalId = os.deleteMessengerExternalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessengerExternalId = os.patchMessengerExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
