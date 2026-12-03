import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfiguration =
  os.postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
