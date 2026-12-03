import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVerifiedAccessEndpoint =
  os.getActionModifyVerifiedAccessEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVerifiedAccessEndpoint =
  os.postActionModifyVerifiedAccessEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
