import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAdvertiseByoipCidr = os
  .route({
    method: 'GET',
    path: '/#Action=AdvertiseByoipCidr',
    description:
      '<p>Advertises an IPv4 or IPv6 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP).</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>We recommend that you stop advertising the BYOIP CIDR from other locations when you advertise it from Amazon Web Services. To minimize down time, you can configure your Amazon Web Services resources to use an address from a BYOIP CIDR before it is advertised, and then simultaneously stop advertising it from the current location and start advertising it through Amazon Web Services.</p> <p>It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of BGP propagation delays.</p> <p>To stop advertising the BYOIP CIDR, use <a>WithdrawByoipCidr</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Cidr: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AdvertiseByoipCidr'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAdvertiseByoipCidr = os
  .route({
    method: 'POST',
    path: '/#Action=AdvertiseByoipCidr',
    description:
      '<p>Advertises an IPv4 or IPv6 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP).</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>We recommend that you stop advertising the BYOIP CIDR from other locations when you advertise it from Amazon Web Services. To minimize down time, you can configure your Amazon Web Services resources to use an address from a BYOIP CIDR before it is advertised, and then simultaneously stop advertising it from the current location and start advertising it through Amazon Web Services.</p> <p>It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of BGP propagation delays.</p> <p>To stop advertising the BYOIP CIDR, use <a>WithdrawByoipCidr</a>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('AdvertiseByoipCidr'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
