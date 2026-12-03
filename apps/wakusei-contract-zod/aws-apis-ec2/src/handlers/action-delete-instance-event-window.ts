import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteInstanceEventWindow = os.getActionDeleteInstanceEventWindow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteInstanceEventWindow = os.postActionDeleteInstanceEventWindow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
