import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTraffic =
  os.postXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTraffic.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
