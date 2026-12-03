import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBClusterParameterGroup =
  os.getActionDeleteDBClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteDBClusterParameterGroup =
  os.postActionDeleteDBClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
