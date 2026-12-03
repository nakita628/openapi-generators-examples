import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceListApplications =
  os.postXAmzTargetEC2WindowsBarleyServiceListApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
