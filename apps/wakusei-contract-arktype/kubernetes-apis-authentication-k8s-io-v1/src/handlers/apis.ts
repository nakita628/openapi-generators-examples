import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApisAuthenticationK8sIoV1 = os.getApisAuthenticationK8sIoV1.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApisAuthenticationK8sIoV1Selfsubjectreviews =
  os.postApisAuthenticationK8sIoV1Selfsubjectreviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApisAuthenticationK8sIoV1Tokenreviews =
  os.postApisAuthenticationK8sIoV1Tokenreviews.handler(async ({ input }) => { throw new Error('Not implemented') })
