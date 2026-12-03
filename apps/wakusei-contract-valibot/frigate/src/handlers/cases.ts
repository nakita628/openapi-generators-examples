import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCases = os.getCases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCases = os.postCases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCasesCaseId = os.getCasesCaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCasesCaseId = os.deleteCasesCaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCasesCaseId = os.patchCasesCaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCasesCaseIdDownload = os.getCasesCaseIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
