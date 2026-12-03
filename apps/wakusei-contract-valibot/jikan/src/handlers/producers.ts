import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProducersId = os.getProducersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProducersIdFull = os.getProducersIdFull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProducersIdExternal = os.getProducersIdExternal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProducers = os.getProducers.handler(async ({ input }) => { throw new Error('Not implemented') })
