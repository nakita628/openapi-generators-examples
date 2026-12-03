import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId =
  os.getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId =
  os.deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getShieldInformationBarrierSegmentMembers =
  os.getShieldInformationBarrierSegmentMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShieldInformationBarrierSegmentMembers =
  os.postShieldInformationBarrierSegmentMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
