import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV4Boundaries = os.postV4Boundaries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4BoundariesQuery = os.postV4BoundariesQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4BoundariesBoundaryId = os.getV4BoundariesBoundaryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4Exports = os.postV4Exports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ExportsExportIdContents = os.getV4ExportsExportIdContents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ExportsExportIdStatus = os.getV4ExportsExportIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationId =
  os.getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4Fields = os.getV4Fields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4FieldsAll = os.getV4FieldsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4FieldsFieldId = os.getV4FieldsFieldId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4LayersAsApplied = os.getV4LayersAsApplied.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4LayersAsAppliedActivityIdContents =
  os.getV4LayersAsAppliedActivityIdContents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4LayersAsHarvested = os.getV4LayersAsHarvested.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4LayersAsHarvestedActivityIdContents =
  os.getV4LayersAsHarvestedActivityIdContents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4LayersAsPlanted = os.getV4LayersAsPlanted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4LayersAsPlantedActivityIdContents =
  os.getV4LayersAsPlantedActivityIdContents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4LayersScoutingObservations = os.getV4LayersScoutingObservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4LayersScoutingObservationsScoutingObservationId =
  os.getV4LayersScoutingObservationsScoutingObservationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4LayersScoutingObservationsScoutingObservationIdAttachments =
  os.getV4LayersScoutingObservationsScoutingObservationIdAttachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContents =
  os.getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV4OperationsAll = os.getV4OperationsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ResourceOwnersResourceOwnerId = os.getV4ResourceOwnersResourceOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4Uploads = os.postV4Uploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4UploadsStatusQuery = os.postV4UploadsStatusQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4UploadsUploadId = os.putV4UploadsUploadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UploadsUploadIdStatus = os.getV4UploadsUploadIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
