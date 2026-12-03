import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEntityFacets = os.getEntityFacets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEntityFacets = os.postEntityFacets.handler(async ({ input }) => { throw new Error('Not implemented') })
