import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta2Name = os.getV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta2Name = os.deleteV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta2Name = os.patchV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2NameDownload = os.getV1beta2NameDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2ParentModels = os.getV1beta2ParentModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2ParentModels = os.postV1beta2ParentModels.handler(async ({ input }) => { throw new Error('Not implemented') })
