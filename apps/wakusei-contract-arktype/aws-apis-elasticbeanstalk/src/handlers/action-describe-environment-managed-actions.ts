import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEnvironmentManagedActions =
  os.getActionDescribeEnvironmentManagedActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeEnvironmentManagedActions =
  os.postActionDescribeEnvironmentManagedActions.handler(async ({ input }) => { throw new Error('Not implemented') })
