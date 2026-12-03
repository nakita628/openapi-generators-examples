import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1alpha2Name = os.getV1alpha2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1alpha2Name = os.deleteV1alpha2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1alpha2Name = os.patchV1alpha2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha2NameCancel = os.postV1alpha2NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha2ParentWorkerPools = os.getV1alpha2ParentWorkerPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha2ParentWorkerPools = os.postV1alpha2ParentWorkerPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
