import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAFRegional20161128ListRules =
  os.postXAmzTargetAWSWAFRegional20161128ListRules.handler(async ({ input }) => { throw new Error('Not implemented') })
