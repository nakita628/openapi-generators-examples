import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoad = os.getRoad.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoadMetaCategories = os.getRoadMetaCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoadMetaSeverities = os.getRoadMetaSeverities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoadAllDisruptionDisruptionIds = os.getRoadAllDisruptionDisruptionIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRoadAllStreetDisruption = os.getRoadAllStreetDisruption.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRoadIds = os.getRoadIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoadIdsDisruption = os.getRoadIdsDisruption.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoadIdsStatus = os.getRoadIdsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
