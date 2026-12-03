import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettings =
  os.postXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettings.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
