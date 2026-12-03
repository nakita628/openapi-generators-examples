import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyInstanceEventWindow = os.getActionModifyInstanceEventWindow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyInstanceEventWindow = os.postActionModifyInstanceEventWindow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
