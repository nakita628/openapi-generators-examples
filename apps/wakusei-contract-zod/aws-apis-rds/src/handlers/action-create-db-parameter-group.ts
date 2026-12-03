import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBParameterGroup = os.getActionCreateDBParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDBParameterGroup = os.postActionCreateDBParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
