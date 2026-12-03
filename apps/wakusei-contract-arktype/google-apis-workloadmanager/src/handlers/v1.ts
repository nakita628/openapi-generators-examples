import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1LocationInsightsWriteInsight = os.postV1LocationInsightsWriteInsight.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameExecutionsRun = os.postV1NameExecutionsRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentEvaluations = os.getV1ParentEvaluations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentEvaluations = os.postV1ParentEvaluations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentExecutions = os.getV1ParentExecutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentResults = os.getV1ParentResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRules = os.getV1ParentRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentScannedResources = os.getV1ParentScannedResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
