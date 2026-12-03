import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putContactFlowsInstanceId = os.putContactFlowsInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactFlowsInstanceIdContactFlowId =
  os.getContactFlowsInstanceIdContactFlowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactFlowsInstanceIdContactFlowId =
  os.deleteContactFlowsInstanceIdContactFlowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactFlowsInstanceIdContactFlowIdContent =
  os.postContactFlowsInstanceIdContactFlowIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactFlowsInstanceIdContactFlowIdMetadata =
  os.postContactFlowsInstanceIdContactFlowIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactFlowsInstanceIdContactFlowIdName =
  os.postContactFlowsInstanceIdContactFlowIdName.handler(async ({ input }) => { throw new Error('Not implemented') })
