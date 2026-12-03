import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRetargeting = os.getRetargeting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRetargeting = os.postRetargeting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRetargetingCount = os.getRetargetingCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRetargetingId = os.getRetargetingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRetargetingId = os.postRetargetingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRetargetingId = os.deleteRetargetingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRetargetingIdDatapoints = os.getRetargetingIdDatapoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRetargetingIdDatapointsCount = os.getRetargetingIdDatapointsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
