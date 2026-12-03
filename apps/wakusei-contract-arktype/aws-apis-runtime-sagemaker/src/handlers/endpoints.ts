import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEndpointsEndpointNameInvocations = os.postEndpointsEndpointNameInvocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocation =
  os.postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
