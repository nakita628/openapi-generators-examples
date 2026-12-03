import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResetDBClusterParameterGroup =
  os.getActionResetDBClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionResetDBClusterParameterGroup =
  os.postActionResetDBClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
