import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClients = os.getClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClients = os.postClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClientsIdClient = os.getClientsIdClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClientsIdClient = os.putClientsIdClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClientsIdClient = os.deleteClientsIdClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClientsIdClientLogo = os.postClientsIdClientLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClientsIdClientLogo = os.deleteClientsIdClientLogo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
