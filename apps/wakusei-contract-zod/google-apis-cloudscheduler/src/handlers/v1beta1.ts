import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameLocations = os.getV1beta1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NamePause = os.postV1beta1NamePause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameResume = os.postV1beta1NameResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameRun = os.postV1beta1NameRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentJobs = os.getV1beta1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentJobs = os.postV1beta1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
