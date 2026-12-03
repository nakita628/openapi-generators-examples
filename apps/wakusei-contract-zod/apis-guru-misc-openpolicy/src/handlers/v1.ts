import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Compile = os.postV1Compile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Config = os.getV1Config.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DataPath = os.getV1DataPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataPath = os.postV1DataPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1DataPath = os.putV1DataPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DataPath = os.deleteV1DataPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DataPath = os.patchV1DataPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Policies = os.getV1Policies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PoliciesId = os.getV1PoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1PoliciesId = os.putV1PoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1PoliciesId = os.deleteV1PoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Query = os.getV1Query.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Query = os.postV1Query.handler(async ({ input }) => { throw new Error('Not implemented') })
