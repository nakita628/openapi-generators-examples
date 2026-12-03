import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAdminPortalLinkTokens = os.postAdminPortalLinkTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminPortalLinkTokensAdminPortalLinkTokenIDRevoke =
  os.postAdminPortalLinkTokensAdminPortalLinkTokenIDRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
