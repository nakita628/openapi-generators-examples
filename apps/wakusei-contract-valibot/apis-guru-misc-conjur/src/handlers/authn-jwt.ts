import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthnJwtServiceIdAccountAuthenticate =
  os.postAuthnJwtServiceIdAccountAuthenticate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthnJwtServiceIdAccountIdAuthenticate =
  os.postAuthnJwtServiceIdAccountIdAuthenticate.handler(async ({ input }) => { throw new Error('Not implemented') })
