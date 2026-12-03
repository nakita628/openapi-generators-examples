import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeCommit20150413ListPullRequests =
  os.postXAmzTargetCodeCommit20150413ListPullRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
