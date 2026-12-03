import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCopyDBParameterGroup = os.getActionCopyDBParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCopyDBParameterGroup = os.postActionCopyDBParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
