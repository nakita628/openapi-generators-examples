import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeCommit20150413TestRepositoryTriggers =
  os.postXAmzTargetCodeCommit20150413TestRepositoryTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
