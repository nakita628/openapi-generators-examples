import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroup =
  os.postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
