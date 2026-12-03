import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClientsId = os.getClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClientsId = os.putClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClientsId = os.deleteClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchClientsId = os.patchClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClientsIdVerify = os.putClientsIdVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClientsIdUnverify = os.putClientsIdUnverify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClients = os.getClients.handler(async ({ input }) => { throw new Error('Not implemented') })
