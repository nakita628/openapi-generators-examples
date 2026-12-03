import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEeMsisdn = os.postEeMsisdn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEeOffers = os.postEeOffers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEePin = os.postEePin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEePin = os.putEePin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEePlans = os.getEePlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEePlansId = os.getEePlansId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEeTokenCreate = os.getEeTokenCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
