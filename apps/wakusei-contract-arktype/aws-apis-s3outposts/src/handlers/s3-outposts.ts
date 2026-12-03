import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postS3OutpostsCreateEndpoint = os.postS3OutpostsCreateEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteS3OutpostsDeleteEndpointEndpointIdOutpostId =
  os.deleteS3OutpostsDeleteEndpointEndpointIdOutpostId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getS3OutpostsListEndpoints = os.getS3OutpostsListEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getS3OutpostsListOutpostsWithS3 = os.getS3OutpostsListOutpostsWithS3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getS3OutpostsListSharedEndpointsOutpostId =
  os.getS3OutpostsListSharedEndpointsOutpostId.handler(async ({ input }) => { throw new Error('Not implemented') })
