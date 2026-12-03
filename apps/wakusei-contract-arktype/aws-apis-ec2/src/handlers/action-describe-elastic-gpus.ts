import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeElasticGpus = os.getActionDescribeElasticGpus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeElasticGpus = os.postActionDescribeElasticGpus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
