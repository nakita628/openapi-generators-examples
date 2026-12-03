import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonForecastDescribeDataset =
  os.postXAmzTargetAmazonForecastDescribeDataset.handler(async ({ input }) => { throw new Error('Not implemented') })
