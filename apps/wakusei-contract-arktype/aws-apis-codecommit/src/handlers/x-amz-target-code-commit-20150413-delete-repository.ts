import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeCommit20150413DeleteRepository =
  os.postXAmzTargetCodeCommit20150413DeleteRepository.handler(async ({ input }) => { throw new Error('Not implemented') })
