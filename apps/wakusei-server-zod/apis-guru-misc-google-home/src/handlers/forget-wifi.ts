import { os } from '@orpc/server'
import { ForgetWiFiNetworkRequestSchema } from '../components'

export const postForgetWifi = os
  .route({
    method: 'POST',
    path: '/forget_wifi',
    tags: ['Wifi'],
    summary: 'Forget Wi-Fi Network',
    description:
      'This is to forget a saved network by `wpa_id`. Get the `wpa_id` from /setup/configured_networks',
  })
  .input(ForgetWiFiNetworkRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
