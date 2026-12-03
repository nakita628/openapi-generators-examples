import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPredictions = os.getPredictions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPredictions = os.postPredictions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPredictionsPredictionId = os.getPredictionsPredictionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPredictionsPredictionIdCancel = os.postPredictionsPredictionIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
