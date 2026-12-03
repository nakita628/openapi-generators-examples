import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperationGetShippingLabelActionGetShippingLabel =
  os.getOperationGetShippingLabelActionGetShippingLabel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOperationGetShippingLabelActionGetShippingLabel =
  os.postOperationGetShippingLabelActionGetShippingLabel.handler(async ({ input }) => { throw new Error('Not implemented') })
