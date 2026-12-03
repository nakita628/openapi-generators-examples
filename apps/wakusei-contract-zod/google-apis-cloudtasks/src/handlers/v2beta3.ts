import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2beta3Name = os.getV2beta3Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2beta3Name = os.deleteV2beta3Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2beta3Name = os.patchV2beta3Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2beta3NameLocations = os.getV2beta3NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2beta3NamePause = os.postV2beta3NamePause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2beta3NamePurge = os.postV2beta3NamePurge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2beta3NameResume = os.postV2beta3NameResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2beta3NameRun = os.postV2beta3NameRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2beta3ParentQueues = os.getV2beta3ParentQueues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2beta3ParentQueues = os.postV2beta3ParentQueues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2beta3ParentTasks = os.getV2beta3ParentTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2beta3ParentTasks = os.postV2beta3ParentTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2beta3QueueTasksTaskIdBuffer = os.postV2beta3QueueTasksTaskIdBuffer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2beta3ResourceGetIamPolicy = os.postV2beta3ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2beta3ResourceSetIamPolicy = os.postV2beta3ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2beta3ResourceTestIamPermissions =
  os.postV2beta3ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
