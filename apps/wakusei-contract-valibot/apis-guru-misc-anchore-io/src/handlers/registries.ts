import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegistries = os.getRegistries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRegistries = os.postRegistries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistriesRegistry = os.getRegistriesRegistry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRegistriesRegistry = os.putRegistriesRegistry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRegistriesRegistry = os.deleteRegistriesRegistry.handler(async ({ input }) => { throw new Error('Not implemented') })
