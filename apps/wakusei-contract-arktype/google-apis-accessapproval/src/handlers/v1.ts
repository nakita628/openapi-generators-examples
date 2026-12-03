import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameApprove = os.postV1NameApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDismiss = os.postV1NameDismiss.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameInvalidate = os.postV1NameInvalidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentApprovalRequests = os.getV1ParentApprovalRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
