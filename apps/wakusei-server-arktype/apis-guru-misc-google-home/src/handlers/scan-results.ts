import { os } from '@orpc/server'
import { type } from 'arktype'
import { Example114Schema } from '../components'

export const getScanResults = os
  .route({
    method: 'GET',
    path: '/scan_results',
    tags: ['Wifi'],
    summary: 'Get Wi-Fi Scan Results',
    description:
      'This gets a list of all nearby Wi-Fi access points.\n\nThe list only has the connected AP by default. Once a scan is triggered by `/setup/scan_wifi`, the whole list is cached for ~3 minutes. Then it will revert to returning only the connected AP again.',
  })
  .output(type(Example114Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
