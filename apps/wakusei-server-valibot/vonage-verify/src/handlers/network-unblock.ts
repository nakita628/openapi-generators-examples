import { os } from '@orpc/server'
import { NetworkUnblockResponseOkSchema, NetworkUnblockSchema } from '../components'

export const postNetworkUnblock = os
  .route({
    method: 'POST',
    path: '/network-unblock',
    tags: ['Fraud Management'],
    summary: 'Request a network unblock',
    description:
      'Request to unblock a network that has been blocked due to potential fraud detection\n<div class="Vlt-callout Vlt-callout--critical">\n  <div class="Vlt-callout__content">\n    <h4>Network Unblock is switched off by default.</h4>\n    Please contact Sales to enable the Network Unblock API for your account.\n  </div>\n</div>',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(NetworkUnblockSchema)
  .output(NetworkUnblockResponseOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
