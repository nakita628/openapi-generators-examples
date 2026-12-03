import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppClients = os.getAppClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppClients = os.postAppClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppClientsAppClientId = os.deleteAppClientsAppClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAppClientsAppClientId = os.patchAppClientsAppClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
