import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLightsail20161128GetInstanceAccessDetails =
  os.postXAmzTargetLightsail20161128GetInstanceAccessDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
