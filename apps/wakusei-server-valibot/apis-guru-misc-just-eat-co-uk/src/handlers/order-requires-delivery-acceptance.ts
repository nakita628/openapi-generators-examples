import { os } from '@orpc/server'
import { ConnectorderListSchema } from '../components'

export const putOrderRequiresDeliveryAcceptance = os
  .route({
    method: 'PUT',
    path: '/order-requires-delivery-acceptance',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
    summary: 'Order requires delivery acceptance',
    description:
      'This webhook will be invoked when we have determined that an order is required acceptance for delivery. Upon receiving the request, the order should be scheduled for pickup by a courier/driver. We expect an immediate `201` response from this webhook to denote that you have received the request.',
    successStatus: 201,
    successDescription:
      'In the event of successful handling of the request, a 201 status code should be returned, indicating acknowledgement of transmission success.',
  })
  .input(ConnectorderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
