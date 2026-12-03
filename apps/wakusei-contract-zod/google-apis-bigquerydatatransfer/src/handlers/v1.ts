import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCheckValidCreds = os.postV1NameCheckValidCreds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameEnrollDataSources = os.postV1NameEnrollDataSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentDataSources = os.getV1ParentDataSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRuns = os.getV1ParentRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentTransferConfigs = os.getV1ParentTransferConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentTransferConfigs = os.postV1ParentTransferConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentTransferLogs = os.getV1ParentTransferLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentScheduleRuns = os.postV1ParentScheduleRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentStartManualRuns = os.postV1ParentStartManualRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
