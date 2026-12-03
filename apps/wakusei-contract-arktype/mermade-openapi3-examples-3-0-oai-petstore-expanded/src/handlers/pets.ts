import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPets = os.getPets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPets = os.postPets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPetsId = os.getPetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePetsId = os.deletePetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
