import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetOvertureServiceDescribeLoa =
  os.postXAmzTargetOvertureServiceDescribeLoa.handler(async ({ input }) => { throw new Error('Not implemented') })
