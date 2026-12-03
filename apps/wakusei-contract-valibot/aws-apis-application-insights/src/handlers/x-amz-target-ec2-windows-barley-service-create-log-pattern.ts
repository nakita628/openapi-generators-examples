import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceCreateLogPattern =
  os.postXAmzTargetEC2WindowsBarleyServiceCreateLogPattern.handler(async ({ input }) => { throw new Error('Not implemented') })
