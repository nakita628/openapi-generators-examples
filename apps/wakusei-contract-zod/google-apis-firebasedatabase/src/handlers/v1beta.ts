import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameDisable = os.postV1betaNameDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameReenable = os.postV1betaNameReenable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameUndelete = os.postV1betaNameUndelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentInstances = os.getV1betaParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaParentInstances = os.postV1betaParentInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
