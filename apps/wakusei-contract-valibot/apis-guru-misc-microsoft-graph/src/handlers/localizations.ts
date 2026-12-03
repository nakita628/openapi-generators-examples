import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocalizations = os.getLocalizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocalizations = os.postLocalizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocalizationsCount = os.getLocalizationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocalizationsOrganizationalBrandingLocalizationId =
  os.getLocalizationsOrganizationalBrandingLocalizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLocalizationsOrganizationalBrandingLocalizationId =
  os.deleteLocalizationsOrganizationalBrandingLocalizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLocalizationsOrganizationalBrandingLocalizationId =
  os.patchLocalizationsOrganizationalBrandingLocalizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage =
  os.getLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage =
  os.putLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getLocalizationsOrganizationalBrandingLocalizationIdBannerLogo =
  os.getLocalizationsOrganizationalBrandingLocalizationIdBannerLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLocalizationsOrganizationalBrandingLocalizationIdBannerLogo =
  os.putLocalizationsOrganizationalBrandingLocalizationIdBannerLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocalizationsOrganizationalBrandingLocalizationIdSquareLogo =
  os.getLocalizationsOrganizationalBrandingLocalizationIdSquareLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLocalizationsOrganizationalBrandingLocalizationIdSquareLogo =
  os.putLocalizationsOrganizationalBrandingLocalizationIdSquareLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
