import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameRun = os.postV1NameRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameStop = os.postV1NameStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentJobs = os.getV1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentPipelines = os.getV1ParentPipelines.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentPipelines = os.postV1ParentPipelines.handler(async ({ input }) => { throw new Error('Not implemented') })
