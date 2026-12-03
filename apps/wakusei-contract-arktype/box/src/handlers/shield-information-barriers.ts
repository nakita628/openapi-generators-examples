import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShieldInformationBarriersShieldInformationBarrierId =
  os.getShieldInformationBarriersShieldInformationBarrierId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShieldInformationBarriersChangeStatus =
  os.postShieldInformationBarriersChangeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShieldInformationBarriers = os.getShieldInformationBarriers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postShieldInformationBarriers = os.postShieldInformationBarriers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
