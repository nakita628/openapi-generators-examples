import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postObjectsBatchDefaultObject = os.postObjectsBatchDefaultObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getObjectsDefinitionsDefault = os.getObjectsDefinitionsDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postObjectsDefinitionsDefault = os.postObjectsDefinitionsDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getObjectsDefinitionsDefaultObject = os.getObjectsDefinitionsDefaultObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteObjectsDefinitionsDefaultObject =
  os.deleteObjectsDefinitionsDefaultObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getObjectsJobs = os.getObjectsJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postObjectsJobs = os.postObjectsJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getObjectsJobsId = os.getObjectsJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getObjectsJobsIdErrors = os.getObjectsJobsIdErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postObjectsJobsIdFiles = os.postObjectsJobsIdFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postObjectsMigrations = os.postObjectsMigrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getObjectsRecordsDefaultObject = os.getObjectsRecordsDefaultObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postObjectsRecordsDefaultObject = os.postObjectsRecordsDefaultObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getObjectsRecordsDefaultObjectId = os.getObjectsRecordsDefaultObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putObjectsRecordsDefaultObjectId = os.putObjectsRecordsDefaultObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteObjectsRecordsDefaultObjectId = os.deleteObjectsRecordsDefaultObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchObjectsRecordsDefaultObjectId = os.patchObjectsRecordsDefaultObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
