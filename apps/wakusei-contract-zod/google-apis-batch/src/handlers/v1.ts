import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentJobs = os.getV1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentJobs = os.postV1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentStateReport = os.postV1ParentStateReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentTasks = os.getV1ParentTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
