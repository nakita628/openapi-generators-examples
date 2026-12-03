import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCameraName = os.getCameraName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCameraNamePtzInfo = os.getCameraNamePtzInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCameraNameLatestExtension = os.getCameraNameLatestExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCameraNameRecordingsFrameTimeSnapshotFormat =
  os.getCameraNameRecordingsFrameTimeSnapshotFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCameraNamePlusFrameTime = os.postCameraNamePlusFrameTime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCameraNameStartStartTsEndEndTsClipMp4 =
  os.getCameraNameStartStartTsEndEndTsClipMp4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCameraNameGridJpg = os.getCameraNameGridJpg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCameraNameRegionGrid = os.deleteCameraNameRegionGrid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCameraNameStartStartTsEndEndTsPreviewGif =
  os.getCameraNameStartStartTsEndEndTsPreviewGif.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCameraNameStartStartTsEndEndTsPreviewMp4 =
  os.getCameraNameStartStartTsEndEndTsPreviewMp4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCameraNameLabelThumbnailJpg = os.getCameraNameLabelThumbnailJpg.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCameraNameLabelBestJpg = os.getCameraNameLabelBestJpg.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCameraNameLabelClipMp4 = os.getCameraNameLabelClipMp4.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCameraNameLabelSnapshotJpg = os.getCameraNameLabelSnapshotJpg.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCameraNameSearchMotion = os.postCameraNameSearchMotion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCameraNameSearchMotionJobId = os.getCameraNameSearchMotionJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCameraNameSearchMotionJobIdCancel =
  os.postCameraNameSearchMotionJobIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCameraNameRecordingsSummary = os.getCameraNameRecordingsSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCameraNameRecordingsCoverage = os.getCameraNameRecordingsCoverage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCameraNameRecordings = os.getCameraNameRecordings.handler(async ({ input }) => { throw new Error('Not implemented') })
