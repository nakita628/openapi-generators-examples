import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMctemplatesInfo = os.postMctemplatesInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMctemplatesList = os.postMctemplatesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMctemplatesRender = os.postMctemplatesRender.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMctemplatesTimeSeries = os.postMctemplatesTimeSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
