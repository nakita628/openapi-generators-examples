import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServices = os.getServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesId = os.getServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServicesId = os.putServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
