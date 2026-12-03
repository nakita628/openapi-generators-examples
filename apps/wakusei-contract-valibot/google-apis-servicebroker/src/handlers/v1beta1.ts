import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameLastOperation = os.getV1beta1NameLastOperation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentBindings = os.getV1beta1ParentBindings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentBrokers = os.getV1beta1ParentBrokers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentBrokers = os.postV1beta1ParentBrokers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentInstances = os.getV1beta1ParentInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1beta1ParentServiceBindingsBindingId =
  os.putV1beta1ParentServiceBindingsBindingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentV2Catalog = os.getV1beta1ParentV2Catalog.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1beta1ParentV2ServiceInstancesInstanceId =
  os.putV1beta1ParentV2ServiceInstancesInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ResourceGetIamPolicy = os.getV1beta1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceSetIamPolicy = os.postV1beta1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceTestIamPermissions =
  os.postV1beta1ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
