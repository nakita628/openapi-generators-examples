import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocationsMetros = os.getLocationsMetros.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsMetrosId = os.getLocationsMetrosId.handler(async ({ input }) => { throw new Error('Not implemented') })
