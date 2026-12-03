import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGrants = os.getGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGrants = os.postGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGrantsId = os.getGrantsId.handler(async ({ input }) => { throw new Error('Not implemented') })
