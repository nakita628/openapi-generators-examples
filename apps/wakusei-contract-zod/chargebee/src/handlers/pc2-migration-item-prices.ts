import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPc2MigrationItemPrices = os.getPc2MigrationItemPrices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPc2MigrationItemPricesPc2MigrationItemPriceIdDelete =
  os.postPc2MigrationItemPricesPc2MigrationItemPriceIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPc2MigrationItemPricesPc2MigrationItemPriceId =
  os.getPc2MigrationItemPricesPc2MigrationItemPriceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPc2MigrationItemPricesPc2MigrationItemPriceId =
  os.postPc2MigrationItemPricesPc2MigrationItemPriceId.handler(async ({ input }) => { throw new Error('Not implemented') })
