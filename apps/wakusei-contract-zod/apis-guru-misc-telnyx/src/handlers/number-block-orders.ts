import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNumberBlockOrders = os.getNumberBlockOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNumberBlockOrders = os.postNumberBlockOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNumberBlockOrdersNumberBlockOrderId =
  os.getNumberBlockOrdersNumberBlockOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
