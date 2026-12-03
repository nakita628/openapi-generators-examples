import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceUntagResource =
  os.postXAmzTargetEC2WindowsBarleyServiceUntagResource.handler(async ({ input }) => { throw new Error('Not implemented') })
