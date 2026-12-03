import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetOvertureServiceUpdateLag =
  os.postXAmzTargetOvertureServiceUpdateLag.handler(async ({ input }) => { throw new Error('Not implemented') })
