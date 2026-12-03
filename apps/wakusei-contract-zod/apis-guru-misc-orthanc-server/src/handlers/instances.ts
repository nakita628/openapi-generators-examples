import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInstances = os.getInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstances = os.postInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesId = os.getInstancesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInstancesId = os.deleteInstancesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstancesIdAnonymize = os.postInstancesIdAnonymize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdAttachments = os.getInstancesIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdAttachmentsName = os.getInstancesIdAttachmentsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putInstancesIdAttachmentsName = os.putInstancesIdAttachmentsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInstancesIdAttachmentsName = os.deleteInstancesIdAttachmentsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInstancesIdAttachmentsNameCompress =
  os.postInstancesIdAttachmentsNameCompress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdAttachmentsNameCompressedData =
  os.getInstancesIdAttachmentsNameCompressedData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdAttachmentsNameCompressedMd5 =
  os.getInstancesIdAttachmentsNameCompressedMd5.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdAttachmentsNameCompressedSize =
  os.getInstancesIdAttachmentsNameCompressedSize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdAttachmentsNameData = os.getInstancesIdAttachmentsNameData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdAttachmentsNameInfo = os.getInstancesIdAttachmentsNameInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdAttachmentsNameIsCompressed =
  os.getInstancesIdAttachmentsNameIsCompressed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdAttachmentsNameMd5 = os.getInstancesIdAttachmentsNameMd5.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdAttachmentsNameSize = os.getInstancesIdAttachmentsNameSize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInstancesIdAttachmentsNameUncompress =
  os.postInstancesIdAttachmentsNameUncompress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstancesIdAttachmentsNameVerifyMd5 =
  os.postInstancesIdAttachmentsNameVerifyMd5.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdContent = os.getInstancesIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstancesIdExport = os.postInstancesIdExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdFile = os.getInstancesIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdFrames = os.getInstancesIdFrames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdFramesFrame = os.getInstancesIdFramesFrame.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdFramesFrameImageInt16 = os.getInstancesIdFramesFrameImageInt16.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdFramesFrameImageUint16 = os.getInstancesIdFramesFrameImageUint16.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdFramesFrameImageUint8 = os.getInstancesIdFramesFrameImageUint8.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdFramesFrameMatlab = os.getInstancesIdFramesFrameMatlab.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdFramesFrameNumpy = os.getInstancesIdFramesFrameNumpy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdFramesFramePreview = os.getInstancesIdFramesFramePreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdFramesFrameRaw = os.getInstancesIdFramesFrameRaw.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdFramesFrameRawGz = os.getInstancesIdFramesFrameRawGz.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdFramesFrameRendered = os.getInstancesIdFramesFrameRendered.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdHeader = os.getInstancesIdHeader.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdImageInt16 = os.getInstancesIdImageInt16.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdImageUint16 = os.getInstancesIdImageUint16.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdImageUint8 = os.getInstancesIdImageUint8.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdMatlab = os.getInstancesIdMatlab.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdMetadata = os.getInstancesIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdMetadataName = os.getInstancesIdMetadataName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putInstancesIdMetadataName = os.putInstancesIdMetadataName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInstancesIdMetadataName = os.deleteInstancesIdMetadataName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInstancesIdModify = os.postInstancesIdModify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdModule = os.getInstancesIdModule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdNumpy = os.getInstancesIdNumpy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdPatient = os.getInstancesIdPatient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdPdf = os.getInstancesIdPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdPreview = os.getInstancesIdPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstancesIdReconstruct = os.postInstancesIdReconstruct.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdRendered = os.getInstancesIdRendered.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdSeries = os.getInstancesIdSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdSimplifiedTags = os.getInstancesIdSimplifiedTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstancesIdStatistics = os.getInstancesIdStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdStudy = os.getInstancesIdStudy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancesIdTags = os.getInstancesIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
