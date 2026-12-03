import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetNetworkFirewall20201112DescribeLoggingConfiguration =
  os.postXAmzTargetNetworkFirewall20201112DescribeLoggingConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
