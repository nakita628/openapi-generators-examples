import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeConfigurationSettings =
  os.getActionDescribeConfigurationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeConfigurationSettings =
  os.postActionDescribeConfigurationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
