import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVerifiedAccessEndpoint =
  os.getActionDeleteVerifiedAccessEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteVerifiedAccessEndpoint =
  os.postActionDeleteVerifiedAccessEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
