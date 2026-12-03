import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBParameterGroup = os.getActionDeleteDBParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteDBParameterGroup = os.postActionDeleteDBParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
