import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMediaStore20170901ListContainers =
  os.postXAmzTargetMediaStore20170901ListContainers.handler(async ({ input }) => { throw new Error('Not implemented') })
