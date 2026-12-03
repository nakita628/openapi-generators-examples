import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFallbackFontFonts = os.getFallbackFontFonts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFallbackFontFontsName = os.getFallbackFontFontsName.handler(async ({ input }) => { throw new Error('Not implemented') })
