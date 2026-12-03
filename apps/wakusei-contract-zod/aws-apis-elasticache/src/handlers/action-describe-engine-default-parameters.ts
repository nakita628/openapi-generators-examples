import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEngineDefaultParameters =
  os.getActionDescribeEngineDefaultParameters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeEngineDefaultParameters =
  os.postActionDescribeEngineDefaultParameters.handler(async ({ input }) => { throw new Error('Not implemented') })
