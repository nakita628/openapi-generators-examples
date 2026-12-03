import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1AppReleasesUpload = os.postV1AppReleasesUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupBatchJoin = os.postV1GroupBatchJoin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupBatchLeave = os.postV1GroupBatchLeave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDistribute = os.postV1NameDistribute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameWait = os.postV1NameWait.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentFeedbackReports = os.getV1ParentFeedbackReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentGroups = os.getV1ParentGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentGroups = os.postV1ParentGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentReleases = os.getV1ParentReleases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentReleasesBatchDelete = os.postV1ParentReleasesBatchDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentTesters = os.getV1ParentTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectTestersBatchAdd = os.postV1ProjectTestersBatchAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectTestersBatchRemove = os.postV1ProjectTestersBatchRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
