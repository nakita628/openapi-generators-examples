import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetMetricWidgetImage = os.getActionGetMetricWidgetImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetMetricWidgetImage = os.postActionGetMetricWidgetImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
