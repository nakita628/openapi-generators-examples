import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20150824ListSizeConstraintSets =
  os.postXAmzTargetAWSWAF20150824ListSizeConstraintSets.handler(async ({ input }) => { throw new Error('Not implemented') })
