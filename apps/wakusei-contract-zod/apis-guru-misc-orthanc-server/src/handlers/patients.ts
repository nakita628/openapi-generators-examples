import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPatients = os.getPatients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsId = os.getPatientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePatientsId = os.deletePatientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPatientsIdAnonymize = os.postPatientsIdAnonymize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdArchive = os.getPatientsIdArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPatientsIdArchive = os.postPatientsIdArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdAttachments = os.getPatientsIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdAttachmentsName = os.getPatientsIdAttachmentsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPatientsIdAttachmentsName = os.putPatientsIdAttachmentsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePatientsIdAttachmentsName = os.deletePatientsIdAttachmentsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPatientsIdAttachmentsNameCompress =
  os.postPatientsIdAttachmentsNameCompress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdAttachmentsNameCompressedData =
  os.getPatientsIdAttachmentsNameCompressedData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdAttachmentsNameCompressedMd5 =
  os.getPatientsIdAttachmentsNameCompressedMd5.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdAttachmentsNameCompressedSize =
  os.getPatientsIdAttachmentsNameCompressedSize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdAttachmentsNameData = os.getPatientsIdAttachmentsNameData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPatientsIdAttachmentsNameInfo = os.getPatientsIdAttachmentsNameInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPatientsIdAttachmentsNameIsCompressed =
  os.getPatientsIdAttachmentsNameIsCompressed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdAttachmentsNameMd5 = os.getPatientsIdAttachmentsNameMd5.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPatientsIdAttachmentsNameSize = os.getPatientsIdAttachmentsNameSize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPatientsIdAttachmentsNameUncompress =
  os.postPatientsIdAttachmentsNameUncompress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPatientsIdAttachmentsNameVerifyMd5 =
  os.postPatientsIdAttachmentsNameVerifyMd5.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdInstances = os.getPatientsIdInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdInstancesTags = os.getPatientsIdInstancesTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPatientsIdMedia = os.getPatientsIdMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPatientsIdMedia = os.postPatientsIdMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdMetadata = os.getPatientsIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdMetadataName = os.getPatientsIdMetadataName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPatientsIdMetadataName = os.putPatientsIdMetadataName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePatientsIdMetadataName = os.deletePatientsIdMetadataName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPatientsIdModify = os.postPatientsIdModify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdModule = os.getPatientsIdModule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdProtected = os.getPatientsIdProtected.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPatientsIdProtected = os.putPatientsIdProtected.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPatientsIdReconstruct = os.postPatientsIdReconstruct.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPatientsIdSeries = os.getPatientsIdSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdSharedTags = os.getPatientsIdSharedTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdStatistics = os.getPatientsIdStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPatientsIdStudies = os.getPatientsIdStudies.handler(async ({ input }) => { throw new Error('Not implemented') })
