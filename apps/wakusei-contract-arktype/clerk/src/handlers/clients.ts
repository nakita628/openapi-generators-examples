import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClients = os.getClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClientsVerify = os.postClientsVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClientsClientId = os.getClientsClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClientsClientIdRevoke = os.postClientsClientIdRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
