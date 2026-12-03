import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaName = os.patchV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaNameLocations = os.getV1betaNameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaNameOperations = os.getV1betaNameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentWorkflows = os.getV1betaParentWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaParentWorkflows = os.postV1betaParentWorkflows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
