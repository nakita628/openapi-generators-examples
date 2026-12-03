import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1beta1Name = os.putV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameWatch = os.postV1beta1NameWatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentConfigs = os.getV1beta1ParentConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentConfigs = os.postV1beta1ParentConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentVariables = os.getV1beta1ParentVariables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentVariables = os.postV1beta1ParentVariables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentWaiters = os.getV1beta1ParentWaiters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentWaiters = os.postV1beta1ParentWaiters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ResourceGetIamPolicy = os.getV1beta1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceSetIamPolicy = os.postV1beta1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceTestIamPermissions =
  os.postV1beta1ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
