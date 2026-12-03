import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMember = os.getMember.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMemberBioguideId = os.getMemberBioguideId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMemberBioguideIdSponsoredLegislation =
  os.getMemberBioguideIdSponsoredLegislation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMemberBioguideIdCosponsoredLegislation =
  os.getMemberBioguideIdCosponsoredLegislation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMemberCongressCongress = os.getMemberCongressCongress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMemberStateCode = os.getMemberStateCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMemberStateCodeDistrict = os.getMemberStateCodeDistrict.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMemberCongressCongressStateCodeDistrict =
  os.getMemberCongressCongressStateCodeDistrict.handler(async ({ input }) => { throw new Error('Not implemented') })
