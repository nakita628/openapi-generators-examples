import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postClient = os.postClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClientClientId = os.getClientClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClientClientIdTokenKind = os.getClientClientIdTokenKind.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
