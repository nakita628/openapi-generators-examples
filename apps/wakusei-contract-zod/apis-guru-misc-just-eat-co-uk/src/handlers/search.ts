import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchAutocompleteTenant = os.getSearchAutocompleteTenant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchRestaurantsTenant = os.getSearchRestaurantsTenant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
