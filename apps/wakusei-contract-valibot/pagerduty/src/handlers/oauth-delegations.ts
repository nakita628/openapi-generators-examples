import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteOauthDelegations = os.deleteOauthDelegations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthDelegationsRevocationRequestsStatus =
  os.getOauthDelegationsRevocationRequestsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
