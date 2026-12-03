import { os } from '@orpc/server'
import { RestaurantOfflineStatusSchema } from '../components'

export const putRestaurantOfflineStatus = os
  .route({
    method: 'PUT',
    path: '/restaurant-offline-status',
    tags: ['Restaurant Events Webhooks', 'publicly-accessible'],
    summary: 'Restaurant Offline Status',
    description:
      "Callback to notify that a restaurant has been taken offline through an active Restaurant Event or there's been a change in whether the restaurant can override a previous offline status.",
  })
  .input(RestaurantOfflineStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
