import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResetServiceSpecificCredential =
  os.getActionResetServiceSpecificCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionResetServiceSpecificCredential =
  os.postActionResetServiceSpecificCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
