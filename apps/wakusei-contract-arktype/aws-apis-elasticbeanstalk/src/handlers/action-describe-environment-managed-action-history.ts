import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEnvironmentManagedActionHistory =
  os.getActionDescribeEnvironmentManagedActionHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeEnvironmentManagedActionHistory =
  os.postActionDescribeEnvironmentManagedActionHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
