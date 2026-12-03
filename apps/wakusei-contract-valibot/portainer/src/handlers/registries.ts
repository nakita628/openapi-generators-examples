import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegistries = os.getRegistries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRegistries = os.postRegistries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistriesId = os.getRegistriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRegistriesId = os.putRegistriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRegistriesId = os.deleteRegistriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRegistriesIdConfigure = os.postRegistriesIdConfigure.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRegistriesPing = os.postRegistriesPing.handler(async ({ input }) => { throw new Error('Not implemented') })
