import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBulkjobsV4DeviceUploads = os.getBulkjobsV4DeviceUploads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBulkjobsV4DeviceUploads = os.postBulkjobsV4DeviceUploads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBulkjobsV4DeviceUploadsJobId = os.patchBulkjobsV4DeviceUploadsJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBulkjobsV4DeviceUploadsJobIdResults =
  os.getBulkjobsV4DeviceUploadsJobIdResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBulkjobsV4DeviceUploadsJobIdStatus =
  os.getBulkjobsV4DeviceUploadsJobIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBulkjobsV4Health = os.getBulkjobsV4Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBulkjobsV4Version = os.getBulkjobsV4Version.handler(async ({ input }) => { throw new Error('Not implemented') })
