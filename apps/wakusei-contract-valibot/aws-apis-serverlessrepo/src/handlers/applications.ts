import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApplications = os.getApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApplications = os.postApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApplicationsApplicationIdVersionsSemanticVersion =
  os.putApplicationsApplicationIdVersionsSemanticVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApplicationsApplicationIdChangesets =
  os.postApplicationsApplicationIdChangesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApplicationsApplicationIdTemplates =
  os.postApplicationsApplicationIdTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationsApplicationId = os.getApplicationsApplicationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApplicationsApplicationId = os.deleteApplicationsApplicationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApplicationsApplicationId = os.patchApplicationsApplicationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApplicationsApplicationIdPolicy = os.getApplicationsApplicationIdPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApplicationsApplicationIdPolicy = os.putApplicationsApplicationIdPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApplicationsApplicationIdTemplatesTemplateId =
  os.getApplicationsApplicationIdTemplatesTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationsApplicationIdDependencies =
  os.getApplicationsApplicationIdDependencies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationsApplicationIdVersions = os.getApplicationsApplicationIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApplicationsApplicationIdUnshare = os.postApplicationsApplicationIdUnshare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
