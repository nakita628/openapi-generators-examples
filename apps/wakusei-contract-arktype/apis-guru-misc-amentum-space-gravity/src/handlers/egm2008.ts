import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEgm2008GeoidHeight = os.getEgm2008GeoidHeight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEgm2008GravityAnomaly = os.getEgm2008GravityAnomaly.handler(async ({ input }) => { throw new Error('Not implemented') })
