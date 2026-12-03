import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameOperations = os.getV2NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameCancel = os.postV2NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameRun = os.postV2NameRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameWait = os.postV2NameWait.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentExecutions = os.getV2ParentExecutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentJobs = os.getV2ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentJobs = os.postV2ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentRevisions = os.getV2ParentRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentServices = os.getV2ParentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentServices = os.postV2ParentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentTasks = os.getV2ParentTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ResourceGetIamPolicy = os.getV2ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceSetIamPolicy = os.postV2ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceTestIamPermissions = os.postV2ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
