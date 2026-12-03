import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1GetIceServerConfig = os.postV1GetIceServerConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SendAlexaOfferToMaster = os.postV1SendAlexaOfferToMaster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
