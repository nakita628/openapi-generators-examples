import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMedicalCondition = os.getMedicalCondition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMedicalConditionSearch = os.getMedicalConditionSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMedicalConditionSearch = os.postMedicalConditionSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
