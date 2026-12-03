import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimeMachinesTimeMachineName = os.getTimeMachinesTimeMachineName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTimeMachinesTimeMachineNameTravelForward =
  os.postTimeMachinesTimeMachineNameTravelForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTimeMachinesTimeMachineNameStartAfresh =
  os.postTimeMachinesTimeMachineNameStartAfresh.handler(async ({ input }) => { throw new Error('Not implemented') })
