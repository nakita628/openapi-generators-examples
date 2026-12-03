import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPhoneNumberOrders = os.getPhoneNumberOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumberOrders = os.postPhoneNumberOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumberOrdersPhoneNumberOrderId =
  os.getPhoneNumberOrdersPhoneNumberOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
