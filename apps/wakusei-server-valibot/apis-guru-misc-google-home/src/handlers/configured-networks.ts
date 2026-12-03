import { os } from '@orpc/server'
import * as v from 'valibot'
import { Example113Schema } from '../components'

export const getConfiguredNetworks = os
  .route({
    method: 'GET',
    path: '/configured_networks',
    tags: ['Wifi'],
    summary: 'Get Saved Networks',
    description:
      'This gets a list of all saved Wi-Fi networks.\n\nEach network has `ssid`, `wpa_auth`, `wpa_cipher` and `wpa_id`.  \n`wpa_id` is an incrementing number used to identify a saved network.  \n#TODO: Add values for `wpa_auth` and `wpa_cipher`.',
  })
  .output(v.array(Example113Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
