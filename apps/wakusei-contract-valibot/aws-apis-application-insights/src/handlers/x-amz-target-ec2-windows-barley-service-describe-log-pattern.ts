import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceDescribeLogPattern =
  os.postXAmzTargetEC2WindowsBarleyServiceDescribeLogPattern.handler(async ({ input }) => { throw new Error('Not implemented') })
