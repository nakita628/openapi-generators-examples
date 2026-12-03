import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1JobsVoiceTranslate = os.postV1JobsVoiceTranslate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JobsVoiceTranslateJobId = os.getV1JobsVoiceTranslateJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1QualityEvaluationsJobId = os.getV1QualityEvaluationsJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
