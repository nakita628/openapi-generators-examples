import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTraffic =
  os.postXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTraffic.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
