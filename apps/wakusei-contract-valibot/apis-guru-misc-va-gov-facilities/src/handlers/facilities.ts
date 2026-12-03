import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFacilities = os.getFacilities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFacilitiesAll = os.getFacilitiesAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFacilitiesId = os.getFacilitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
