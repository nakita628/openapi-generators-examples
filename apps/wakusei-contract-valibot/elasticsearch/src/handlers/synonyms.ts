import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSynonymsId = os.getSynonymsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSynonymsId = os.putSynonymsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSynonymsId = os.deleteSynonymsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSynonymsSetIdRuleId = os.getSynonymsSetIdRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSynonymsSetIdRuleId = os.putSynonymsSetIdRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSynonymsSetIdRuleId = os.deleteSynonymsSetIdRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSynonyms = os.getSynonyms.handler(async ({ input }) => { throw new Error('Not implemented') })
