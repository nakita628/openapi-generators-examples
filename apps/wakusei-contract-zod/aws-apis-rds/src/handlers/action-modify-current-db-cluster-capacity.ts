import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyCurrentDBClusterCapacity =
  os.getActionModifyCurrentDBClusterCapacity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyCurrentDBClusterCapacity =
  os.postActionModifyCurrentDBClusterCapacity.handler(async ({ input }) => { throw new Error('Not implemented') })
