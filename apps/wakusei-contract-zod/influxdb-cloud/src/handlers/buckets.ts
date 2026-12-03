import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBuckets = os.getBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBuckets = os.postBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBucketsBucketID = os.getBucketsBucketID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBucketsBucketID = os.deleteBucketsBucketID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBucketsBucketID = os.patchBucketsBucketID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBucketsBucketIDLabels = os.getBucketsBucketIDLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBucketsBucketIDLabels = os.postBucketsBucketIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBucketsBucketIDLabelsLabelID = os.deleteBucketsBucketIDLabelsLabelID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBucketsBucketIDMembers = os.getBucketsBucketIDMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBucketsBucketIDMembers = os.postBucketsBucketIDMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBucketsBucketIDMembersUserID = os.deleteBucketsBucketIDMembersUserID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBucketsBucketIDOwners = os.getBucketsBucketIDOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBucketsBucketIDOwners = os.postBucketsBucketIDOwners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBucketsBucketIDOwnersUserID = os.deleteBucketsBucketIDOwnersUserID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBucketsBucketIDSchemaMeasurements = os.getBucketsBucketIDSchemaMeasurements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBucketsBucketIDSchemaMeasurements =
  os.postBucketsBucketIDSchemaMeasurements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBucketsBucketIDSchemaMeasurementsMeasurementID =
  os.getBucketsBucketIDSchemaMeasurementsMeasurementID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBucketsBucketIDSchemaMeasurementsMeasurementID =
  os.patchBucketsBucketIDSchemaMeasurementsMeasurementID.handler(async ({ input }) => { throw new Error('Not implemented') })
