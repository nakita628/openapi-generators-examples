import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthorizations = os.getAuthorizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthorizations = os.postAuthorizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthorizationsAuthID = os.getAuthorizationsAuthID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthorizationsAuthID = os.deleteAuthorizationsAuthID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAuthorizationsAuthID = os.patchAuthorizationsAuthID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
