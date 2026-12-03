import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2betaName = os.getV2betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2betaNameLocations = os.getV2betaNameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2betaNameOperations = os.getV2betaNameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaNameCancel = os.postV2betaNameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaParentPipelinesRun = os.postV2betaParentPipelinesRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
