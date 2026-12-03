import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatterns =
  os.postXAmzTargetEC2WindowsBarleyServiceListLogPatterns.handler(async ({ input }) => { throw new Error('Not implemented') })
