import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperatorAutopilotConfiguration = os.getOperatorAutopilotConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOperatorAutopilotConfiguration = os.putOperatorAutopilotConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOperatorAutopilotHealth = os.getOperatorAutopilotHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOperatorRaftConfiguration = os.getOperatorRaftConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOperatorRaftPeer = os.deleteOperatorRaftPeer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOperatorSchedulerConfiguration = os.getOperatorSchedulerConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOperatorSchedulerConfiguration = os.postOperatorSchedulerConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
