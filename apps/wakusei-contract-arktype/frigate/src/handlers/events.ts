import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEvents = os.getEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsExplore = os.getEventsExplore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsSearch = os.getEventsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsSummary = os.getEventsSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsEventId = os.getEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventsEventId = os.deleteEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsEventIdPlus = os.postEventsEventIdPlus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEventsEventIdFalsePositive = os.putEventsEventIdFalsePositive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventsEventIdSubLabel = os.postEventsEventIdSubLabel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventsEventIdRecognizedLicensePlate =
  os.postEventsEventIdRecognizedLicensePlate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsEventIdAttributes = os.postEventsEventIdAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventsEventIdDescription = os.postEventsEventIdDescription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEventsEventIdDescriptionRegenerate =
  os.putEventsEventIdDescriptionRegenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEvents = os.deleteEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsCameraNameLabelCreate = os.postEventsCameraNameLabelCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEventsEventIdEnd = os.putEventsEventIdEnd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsEventIdSnapshotJpg = os.getEventsEventIdSnapshotJpg.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsEventIdThumbnailExtension = os.getEventsEventIdThumbnailExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsEventIdSnapshotCleanWebp = os.getEventsEventIdSnapshotCleanWebp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsEventIdClipMp4 = os.getEventsEventIdClipMp4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsEventIdPreviewGif = os.getEventsEventIdPreviewGif.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
