import { os } from '@orpc/server'
import { ConnecttoWiFiNetworkRequestSchema } from '../components'

export const postConnectWifi = os
  .route({
    method: 'POST',
    path: '/connect_wifi',
    tags: ['Wifi'],
    summary: 'Connect to Wi-Fi Network',
    description:
      '**Note:** Not sure how the password is encrypted. Might be using the public certificate from /setup/eureka_info. So this cannot be used as of now. If someone figures it out, please [create a new issue here](https://github.com/rithvikvibhu/GHLocalApi/issues/new).',
  })
  .input(ConnecttoWiFiNetworkRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
