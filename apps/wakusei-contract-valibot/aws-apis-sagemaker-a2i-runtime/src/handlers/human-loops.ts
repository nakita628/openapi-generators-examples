import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHumanLoopsHumanLoopName = os.getHumanLoopsHumanLoopName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteHumanLoopsHumanLoopName = os.deleteHumanLoopsHumanLoopName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHumanLoops = os.postHumanLoops.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHumanLoopsStop = os.postHumanLoopsStop.handler(async ({ input }) => { throw new Error('Not implemented') })
