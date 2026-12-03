import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutConfigurationSetDeliveryOptions =
  os.getActionPutConfigurationSetDeliveryOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutConfigurationSetDeliveryOptions =
  os.postActionPutConfigurationSetDeliveryOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
