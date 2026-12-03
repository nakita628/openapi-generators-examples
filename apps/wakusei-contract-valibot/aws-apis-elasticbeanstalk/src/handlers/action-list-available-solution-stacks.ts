import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListAvailableSolutionStacks = os.getActionListAvailableSolutionStacks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListAvailableSolutionStacks =
  os.postActionListAvailableSolutionStacks.handler(async ({ input }) => { throw new Error('Not implemented') })
