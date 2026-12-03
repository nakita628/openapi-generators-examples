import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchCarActive = os.getSearchCarActive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchCarActiveRank = os.postSearchCarActiveRank.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchCarActiveRankListings = os.postSearchCarActiveRankListings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchCarAuctionActive = os.getSearchCarAuctionActive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchCarAutoComplete = os.getSearchCarAutoComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchCarFsboActive = os.getSearchCarFsboActive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchCarIncentiveOem = os.getSearchCarIncentiveOem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchCarRecents = os.getSearchCarRecents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchCarUkActive = os.getSearchCarUkActive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchCarUkRecents = os.getSearchCarUkRecents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchHeavyEquipmentActive = os.getSearchHeavyEquipmentActive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchHeavyEquipmentAutoComplete = os.getSearchHeavyEquipmentAutoComplete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchMotorcycleActive = os.getSearchMotorcycleActive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchMotorcycleAutoComplete = os.getSearchMotorcycleAutoComplete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchRvActive = os.getSearchRvActive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchRvAutoComplete = os.getSearchRvAutoComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchRvUkActive = os.getSearchRvUkActive.handler(async ({ input }) => { throw new Error('Not implemented') })
