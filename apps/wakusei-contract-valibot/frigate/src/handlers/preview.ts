import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPreviewCameraNameStartStartTsEndEndTs =
  os.getPreviewCameraNameStartStartTsEndEndTs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreviewYearMonthDayHourCameraNameTzName =
  os.getPreviewYearMonthDayHourCameraNameTzName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreviewCameraNameStartStartTsEndEndTsFrames =
  os.getPreviewCameraNameStartStartTsEndEndTsFrames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreviewFileNameThumbnailWebp = os.getPreviewFileNameThumbnailWebp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPreviewFileNameThumbnailJpg = os.getPreviewFileNameThumbnailJpg.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
