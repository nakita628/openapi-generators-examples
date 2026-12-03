import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociation =
  os.postXAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
