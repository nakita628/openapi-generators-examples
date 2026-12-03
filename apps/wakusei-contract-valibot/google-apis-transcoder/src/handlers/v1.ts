import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentJobTemplates = os.getV1ParentJobTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentJobTemplates = os.postV1ParentJobTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentJobs = os.getV1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentJobs = os.postV1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
