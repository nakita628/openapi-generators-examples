import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceUpdateApplication =
  os.postXAmzTargetEC2WindowsBarleyServiceUpdateApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
