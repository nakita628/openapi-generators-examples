import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAgentStatusInstanceId = os.getAgentStatusInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAgentStatusInstanceId = os.putAgentStatusInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentStatusInstanceIdAgentStatusId =
  os.getAgentStatusInstanceIdAgentStatusId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgentStatusInstanceIdAgentStatusId =
  os.postAgentStatusInstanceIdAgentStatusId.handler(async ({ input }) => { throw new Error('Not implemented') })
