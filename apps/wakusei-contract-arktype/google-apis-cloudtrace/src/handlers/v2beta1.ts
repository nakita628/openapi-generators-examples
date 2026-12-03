import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2beta1Name = os.getV2beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2beta1Name = os.deleteV2beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2beta1Name = os.patchV2beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2beta1ParentTraceSinks = os.getV2beta1ParentTraceSinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2beta1ParentTraceSinks = os.postV2beta1ParentTraceSinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
