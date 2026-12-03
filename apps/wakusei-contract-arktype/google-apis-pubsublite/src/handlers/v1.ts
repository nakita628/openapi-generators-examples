import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1AdminName = os.getV1AdminName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AdminName = os.deleteV1AdminName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AdminName = os.patchV1AdminName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminNameOperations = os.getV1AdminNameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminNamePartitions = os.getV1AdminNamePartitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminNameSubscriptions = os.getV1AdminNameSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminNameTopics = os.getV1AdminNameTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminNameCancel = os.postV1AdminNameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminNameSeek = os.postV1AdminNameSeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminParentReservations = os.getV1AdminParentReservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AdminParentReservations = os.postV1AdminParentReservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminParentSubscriptions = os.getV1AdminParentSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AdminParentSubscriptions = os.postV1AdminParentSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminParentTopics = os.getV1AdminParentTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminParentTopics = os.postV1AdminParentTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CursorParentCursors = os.getV1CursorParentCursors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CursorSubscriptionCommitCursor = os.postV1CursorSubscriptionCommitCursor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TopicStatsTopicComputeHeadCursor =
  os.postV1TopicStatsTopicComputeHeadCursor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TopicStatsTopicComputeMessageStats =
  os.postV1TopicStatsTopicComputeMessageStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TopicStatsTopicComputeTimeCursor =
  os.postV1TopicStatsTopicComputeTimeCursor.handler(async ({ input }) => { throw new Error('Not implemented') })
