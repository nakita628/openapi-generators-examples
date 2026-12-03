import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWordlistSourceLangFiltersAdvanced = os.getWordlistSourceLangFiltersAdvanced.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWordlistSourceLangFiltersBasic = os.getWordlistSourceLangFiltersBasic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
