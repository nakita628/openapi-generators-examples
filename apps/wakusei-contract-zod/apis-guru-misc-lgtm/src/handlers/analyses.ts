import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnalysesAnalysisId = os.getAnalysesAnalysisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalysesAnalysisIdAlerts = os.getAnalysesAnalysisIdAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalysesProjectId = os.postAnalysesProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalysesProjectIdCommitsCommitId = os.getAnalysesProjectIdCommitsCommitId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
