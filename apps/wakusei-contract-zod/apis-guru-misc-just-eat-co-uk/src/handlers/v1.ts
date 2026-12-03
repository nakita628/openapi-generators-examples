import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1TenantRestaurantsEventOffline = os.postV1TenantRestaurantsEventOffline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1TenantRestaurantsIdEventOffline =
  os.deleteV1TenantRestaurantsIdEventOffline.handler(async ({ input }) => { throw new Error('Not implemented') })
