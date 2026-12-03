import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCapacity = os.getCapacity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCapacity = os.postCapacity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCapacityMetros = os.getCapacityMetros.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCapacityMetros = os.postCapacityMetros.handler(async ({ input }) => { throw new Error('Not implemented') })
