import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiBusinessItemId = os.getApiBusinessItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiGovernmentOrganisation = os.getApiGovernmentOrganisation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSeriesMembership = os.getApiSeriesMembership.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTreaty = os.getApiTreaty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTreatyId = os.getApiTreatyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTreatyIdBusinessItems = os.getApiTreatyIdBusinessItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
