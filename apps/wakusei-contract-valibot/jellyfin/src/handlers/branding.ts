import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBrandingConfiguration = os.getBrandingConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrandingCss = os.getBrandingCss.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrandingCssCss = os.getBrandingCssCss.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrandingSplashscreen = os.getBrandingSplashscreen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBrandingSplashscreen = os.postBrandingSplashscreen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBrandingSplashscreen = os.deleteBrandingSplashscreen.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
