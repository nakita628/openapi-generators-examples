import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Operations = os.getV1Operations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Services = os.getV1Services.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Services = os.postV1Services.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ServicesServiceName = os.getV1ServicesServiceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ServicesServiceName = os.deleteV1ServicesServiceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ServicesServiceNameConfig = os.getV1ServicesServiceNameConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ServicesServiceNameConfigs = os.getV1ServicesServiceNameConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ServicesServiceNameConfigs = os.postV1ServicesServiceNameConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ServicesServiceNameConfigsConfigId =
  os.getV1ServicesServiceNameConfigsConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ServicesServiceNameConfigsSubmit =
  os.postV1ServicesServiceNameConfigsSubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ServicesServiceNameRollouts = os.getV1ServicesServiceNameRollouts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ServicesServiceNameRollouts = os.postV1ServicesServiceNameRollouts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ServicesServiceNameRolloutsRolloutId =
  os.getV1ServicesServiceNameRolloutsRolloutId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ServicesServiceNameUndelete = os.postV1ServicesServiceNameUndelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ServicesGenerateConfigReport = os.postV1ServicesGenerateConfigReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ResourceGetIamPolicy = os.postV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
