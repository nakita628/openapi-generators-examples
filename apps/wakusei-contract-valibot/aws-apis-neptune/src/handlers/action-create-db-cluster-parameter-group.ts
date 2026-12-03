import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBClusterParameterGroup =
  os.getActionCreateDBClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateDBClusterParameterGroup =
  os.postActionCreateDBClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
