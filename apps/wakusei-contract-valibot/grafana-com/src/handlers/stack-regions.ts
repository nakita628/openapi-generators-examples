import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStackRegions = os.getStackRegions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStackRegionsClosest = os.getStackRegionsClosest.handler(async ({ input }) => { throw new Error('Not implemented') })
