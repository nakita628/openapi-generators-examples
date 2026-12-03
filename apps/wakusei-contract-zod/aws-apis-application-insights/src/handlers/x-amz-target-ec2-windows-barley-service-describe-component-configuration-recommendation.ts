import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendation =
  os.postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
