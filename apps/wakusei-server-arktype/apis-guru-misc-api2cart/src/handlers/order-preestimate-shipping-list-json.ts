import { os } from '@orpc/server'
import {
  ModelResponseOrderPreestimateShippingListSchema,
  OrderPreestimateShippingListSchema,
} from '../components'

export const postOrderPreestimateShippingListJson = os
  .route({
    method: 'POST',
    path: '/order.preestimate_shipping.list.json',
    tags: ['order'],
    description: 'Retrieve list of order preestimated shipping methods',
    successDescription: 'successful operation',
  })
  .input(OrderPreestimateShippingListSchema)
  .output(ModelResponseOrderPreestimateShippingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
