import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetAccountAuthorizationDetails =
  os.getActionGetAccountAuthorizationDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetAccountAuthorizationDetails =
  os.postActionGetAccountAuthorizationDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
