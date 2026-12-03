import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrgOrgIDOidcCustomClaims = os.getOrgOrgIDOidcCustomClaims.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrgOrgIDOidcCustomClaims = os.deleteOrgOrgIDOidcCustomClaims.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOrgOrgIDOidcCustomClaims = os.patchOrgOrgIDOidcCustomClaims.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgOrgIDProjectProjectIDOidcCustomClaims =
  os.getOrgOrgIDProjectProjectIDOidcCustomClaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgOrgIDProjectProjectIDOidcCustomClaims =
  os.deleteOrgOrgIDProjectProjectIDOidcCustomClaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrgOrgIDProjectProjectIDOidcCustomClaims =
  os.patchOrgOrgIDProjectProjectIDOidcCustomClaims.handler(async ({ input }) => { throw new Error('Not implemented') })
