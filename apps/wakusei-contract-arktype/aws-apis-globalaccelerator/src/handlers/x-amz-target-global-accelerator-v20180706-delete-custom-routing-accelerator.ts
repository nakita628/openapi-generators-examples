import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAccelerator =
  os.postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAccelerator.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
