import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentLineageEvents = os.getV1ParentLineageEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentLineageEvents = os.postV1ParentLineageEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentProcesses = os.getV1ParentProcesses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentProcesses = os.postV1ParentProcesses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRuns = os.getV1ParentRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentRuns = os.postV1ParentRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentBatchSearchLinkProcesses = os.postV1ParentBatchSearchLinkProcesses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentSearchLinks = os.postV1ParentSearchLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
