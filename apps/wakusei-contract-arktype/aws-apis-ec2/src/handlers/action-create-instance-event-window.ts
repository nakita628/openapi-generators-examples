import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateInstanceEventWindow = os.getActionCreateInstanceEventWindow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateInstanceEventWindow = os.postActionCreateInstanceEventWindow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
