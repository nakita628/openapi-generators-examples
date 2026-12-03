import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetServiceLastAccessedDetailsWithEntities =
  os.getActionGetServiceLastAccessedDetailsWithEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetServiceLastAccessedDetailsWithEntities =
  os.postActionGetServiceLastAccessedDetailsWithEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
