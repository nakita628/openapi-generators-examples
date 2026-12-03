import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomainsSourceDomainsLanguageTargetDomainsLanguage =
  os.getDomainsSourceDomainsLanguageTargetDomainsLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsSourceLanguage = os.getDomainsSourceLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
