import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBParameterGroup = os.getActionModifyDBParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyDBParameterGroup = os.postActionModifyDBParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
