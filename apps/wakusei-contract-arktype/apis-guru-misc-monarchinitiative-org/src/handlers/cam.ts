import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCamActivity = os.getCamActivity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCamInstanceId = os.getCamInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCamInstances = os.getCamInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCamModel = os.getCamModel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCamModelContributors = os.getCamModelContributors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCamModelProperties = os.getCamModelProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCamModelPropertyValues = os.getCamModelPropertyValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCamModelQuery = os.getCamModelQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCamModelId = os.getCamModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCamPhysicalInteraction = os.getCamPhysicalInteraction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
