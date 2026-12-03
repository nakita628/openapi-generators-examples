import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetConsoleOutput = os.getActionGetConsoleOutput.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetConsoleOutput = os.postActionGetConsoleOutput.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
