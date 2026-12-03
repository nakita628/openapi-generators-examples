import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMachines = os.getMachines.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMachines = os.postMachines.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMachinesMachineId = os.getMachinesMachineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMachinesMachineId = os.deleteMachinesMachineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMachinesMachineId = os.patchMachinesMachineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMachinesMachineIdSecretKey = os.getMachinesMachineIdSecretKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMachinesMachineIdSecretKeyRotate = os.postMachinesMachineIdSecretKeyRotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMachinesMachineIdScopes = os.postMachinesMachineIdScopes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMachinesMachineIdScopesOtherMachineId =
  os.deleteMachinesMachineIdScopesOtherMachineId.handler(async ({ input }) => { throw new Error('Not implemented') })
