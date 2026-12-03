import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53AutoNamingV20170314ListOperations =
  os.postXAmzTargetRoute53AutoNamingV20170314ListOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
