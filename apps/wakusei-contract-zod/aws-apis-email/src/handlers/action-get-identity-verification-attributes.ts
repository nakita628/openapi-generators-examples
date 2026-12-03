import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetIdentityVerificationAttributes =
  os.getActionGetIdentityVerificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetIdentityVerificationAttributes =
  os.postActionGetIdentityVerificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
