import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetReservedNodeExchangeConfigurationOptions =
  os.getActionGetReservedNodeExchangeConfigurationOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetReservedNodeExchangeConfigurationOptions =
  os.postActionGetReservedNodeExchangeConfigurationOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
