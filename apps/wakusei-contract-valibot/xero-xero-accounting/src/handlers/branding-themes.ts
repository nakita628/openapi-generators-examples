import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBrandingThemes = os.getBrandingThemes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrandingThemesBrandingThemeID = os.getBrandingThemesBrandingThemeID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBrandingThemesBrandingThemeIDPaymentServices =
  os.getBrandingThemesBrandingThemeIDPaymentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBrandingThemesBrandingThemeIDPaymentServices =
  os.postBrandingThemesBrandingThemeIDPaymentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
