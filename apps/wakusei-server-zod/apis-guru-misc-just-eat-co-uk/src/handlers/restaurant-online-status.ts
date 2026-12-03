import { os } from '@orpc/server'
import { RestaurantOfflineStatusSchema } from '../components'

export const putRestaurantOnlineStatus = os
  .route({
    method: 'PUT',
    path: '/restaurant-online-status',
    tags: ['Restaurant Events Webhooks', 'publicly-accessible'],
    summary: 'Restaurant Online Status',
    description:
      'Callback to notify that a restaurant is now able to come back online as there are no longer any active offline Restaurant Events',
  })
  .input(RestaurantOfflineStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
