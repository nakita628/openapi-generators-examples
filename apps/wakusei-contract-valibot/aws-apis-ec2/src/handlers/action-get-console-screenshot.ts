import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetConsoleScreenshot = os.getActionGetConsoleScreenshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetConsoleScreenshot = os.postActionGetConsoleScreenshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
