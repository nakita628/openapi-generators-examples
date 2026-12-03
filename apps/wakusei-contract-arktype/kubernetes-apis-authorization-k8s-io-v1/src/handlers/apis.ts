import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApisAuthorizationK8sIoV1 = os.getApisAuthorizationK8sIoV1.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviews =
  os.postApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviews.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApisAuthorizationK8sIoV1Selfsubjectaccessreviews =
  os.postApisAuthorizationK8sIoV1Selfsubjectaccessreviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApisAuthorizationK8sIoV1Selfsubjectrulesreviews =
  os.postApisAuthorizationK8sIoV1Selfsubjectrulesreviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApisAuthorizationK8sIoV1Subjectaccessreviews =
  os.postApisAuthorizationK8sIoV1Subjectaccessreviews.handler(async ({ input }) => { throw new Error('Not implemented') })
