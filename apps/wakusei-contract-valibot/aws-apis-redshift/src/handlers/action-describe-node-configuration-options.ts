import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNodeConfigurationOptions =
  os.getActionDescribeNodeConfigurationOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeNodeConfigurationOptions =
  os.postActionDescribeNodeConfigurationOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
