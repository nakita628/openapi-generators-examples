import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameConfigVersions = os.getV1NameConfigVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameStates = os.getV1NameStates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameModifyCloudToDeviceConfig = os.postV1NameModifyCloudToDeviceConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameSendCommandToDevice = os.postV1NameSendCommandToDevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentDevices = os.getV1ParentDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDevices = os.postV1ParentDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRegistries = os.getV1ParentRegistries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentRegistries = os.postV1ParentRegistries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentBindDeviceToGateway = os.postV1ParentBindDeviceToGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentUnbindDeviceFromGateway = os.postV1ParentUnbindDeviceFromGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceGetIamPolicy = os.postV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
