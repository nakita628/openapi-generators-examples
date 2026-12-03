import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauthGrants = os.getOauthGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOauthGrantsOauthGrantId = os.deleteOauthGrantsOauthGrantId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
