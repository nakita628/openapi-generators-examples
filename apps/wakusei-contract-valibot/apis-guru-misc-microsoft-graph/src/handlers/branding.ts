import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBranding = os.getBranding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBranding = os.patchBranding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrandingBackgroundImage = os.getBrandingBackgroundImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBrandingBackgroundImage = os.putBrandingBackgroundImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBrandingBannerLogo = os.getBrandingBannerLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBrandingBannerLogo = os.putBrandingBannerLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrandingLocalizations = os.getBrandingLocalizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBrandingLocalizations = os.postBrandingLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBrandingLocalizationsCount = os.getBrandingLocalizationsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBrandingLocalizationsOrganizationalBrandingLocalizationId =
  os.getBrandingLocalizationsOrganizationalBrandingLocalizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBrandingLocalizationsOrganizationalBrandingLocalizationId =
  os.deleteBrandingLocalizationsOrganizationalBrandingLocalizationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchBrandingLocalizationsOrganizationalBrandingLocalizationId =
  os.patchBrandingLocalizationsOrganizationalBrandingLocalizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage =
  os.getBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage =
  os.putBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo =
  os.getBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo =
  os.putBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo =
  os.getBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo =
  os.putBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getBrandingSquareLogo = os.getBrandingSquareLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBrandingSquareLogo = os.putBrandingSquareLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
