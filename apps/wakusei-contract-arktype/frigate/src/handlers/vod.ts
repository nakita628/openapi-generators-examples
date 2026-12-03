import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVodCameraNameStartStartTsEndEndTs = os.getVodCameraNameStartStartTsEndEndTs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVodYearMonthDayHourCameraName = os.getVodYearMonthDayHourCameraName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVodYearMonthDayHourCameraNameTzName =
  os.getVodYearMonthDayHourCameraNameTzName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVodEventEventId = os.getVodEventEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVodClipCameraNameStartStartTsEndEndTs =
  os.getVodClipCameraNameStartStartTsEndEndTs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVodCameraNameStreamStartStartTsEndEndTs =
  os.getVodCameraNameStreamStartStartTsEndEndTs.handler(async ({ input }) => { throw new Error('Not implemented') })
