import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClients = os.getClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClients = os.postClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClientsId = os.getClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClientsId = os.putClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchClientsId = os.patchClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
