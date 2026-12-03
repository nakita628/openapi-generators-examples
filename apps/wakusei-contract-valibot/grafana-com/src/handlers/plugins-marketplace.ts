import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPluginsMarketplaceLicensesRenew = os.postPluginsMarketplaceLicensesRenew.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
