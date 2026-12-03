import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1alpha1Customers = os.getV1alpha1Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1CustomersProvisionDeployment =
  os.postV1alpha1CustomersProvisionDeployment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1InstallerGenerateSecret = os.postV1alpha1InstallerGenerateSecret.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1InstallerValidate = os.postV1alpha1InstallerValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1PoliciesGet = os.postV1alpha1PoliciesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1PoliciesSet = os.postV1alpha1PoliciesSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1PoliciesTest = os.postV1alpha1PoliciesTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1Name = os.getV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1alpha1Name = os.deleteV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1alpha1Name = os.patchV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1NameMove = os.postV1alpha1NameMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1NameSignDevice = os.postV1alpha1NameSignDevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1alpha1NameUpdateSigned = os.patchV1alpha1NameUpdateSigned.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alpha1ParentDeployments = os.getV1alpha1ParentDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentDeployments = os.postV1alpha1ParentDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alpha1ParentDevices = os.getV1alpha1ParentDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1ParentDevices = os.postV1alpha1ParentDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentDevicesCreateSigned =
  os.postV1alpha1ParentDevicesCreateSigned.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1ParentNodes = os.getV1alpha1ParentNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1ParentNodes = os.postV1alpha1ParentNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
