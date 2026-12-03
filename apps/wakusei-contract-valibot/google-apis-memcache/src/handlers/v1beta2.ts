import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1beta2InstanceApplySoftwareUpdate =
  os.postV1beta2InstanceApplySoftwareUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2InstanceRescheduleMaintenance =
  os.postV1beta2InstanceRescheduleMaintenance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2Name = os.getV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta2Name = os.deleteV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta2Name = os.patchV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2NameLocations = os.getV1beta2NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2NameOperations = os.getV1beta2NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2NameApplyParameters = os.postV1beta2NameApplyParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2NameCancel = os.postV1beta2NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta2NameUpdateParameters = os.patchV1beta2NameUpdateParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta2ParentInstances = os.getV1beta2ParentInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2ParentInstances = os.postV1beta2ParentInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
