import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putContactFlowModulesInstanceId = os.putContactFlowModulesInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactFlowModulesInstanceIdContactFlowModuleId =
  os.getContactFlowModulesInstanceIdContactFlowModuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactFlowModulesInstanceIdContactFlowModuleId =
  os.deleteContactFlowModulesInstanceIdContactFlowModuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactFlowModulesInstanceIdContactFlowModuleIdContent =
  os.postContactFlowModulesInstanceIdContactFlowModuleIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactFlowModulesInstanceIdContactFlowModuleIdMetadata =
  os.postContactFlowModulesInstanceIdContactFlowModuleIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
