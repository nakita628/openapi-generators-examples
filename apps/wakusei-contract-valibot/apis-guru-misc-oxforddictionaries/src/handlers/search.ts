import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchSourceLang = os.getSearchSourceLang.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchSourceSearchLanguageTranslationsTargetSearchLanguage =
  os.getSearchSourceSearchLanguageTranslationsTargetSearchLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
