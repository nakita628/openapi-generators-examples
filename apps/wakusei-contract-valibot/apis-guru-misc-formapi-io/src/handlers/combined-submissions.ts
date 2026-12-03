import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCombinedSubmissions = os.getCombinedSubmissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCombinedSubmissions = os.postCombinedSubmissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCombinedSubmissionsCombinedSubmissionId =
  os.getCombinedSubmissionsCombinedSubmissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCombinedSubmissionsCombinedSubmissionId =
  os.deleteCombinedSubmissionsCombinedSubmissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
