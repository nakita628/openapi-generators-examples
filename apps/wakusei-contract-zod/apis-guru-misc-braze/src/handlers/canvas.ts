import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCanvasDataSeries = os.getCanvasDataSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCanvasDataSummary = os.getCanvasDataSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCanvasDetails = os.getCanvasDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCanvasList = os.getCanvasList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCanvasTriggerScheduleCreate = os.postCanvasTriggerScheduleCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
