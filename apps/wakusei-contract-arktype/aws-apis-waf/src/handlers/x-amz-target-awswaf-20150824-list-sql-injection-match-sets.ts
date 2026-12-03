import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20150824ListSqlInjectionMatchSets =
  os.postXAmzTargetAWSWAF20150824ListSqlInjectionMatchSets.handler(async ({ input }) => { throw new Error('Not implemented') })
