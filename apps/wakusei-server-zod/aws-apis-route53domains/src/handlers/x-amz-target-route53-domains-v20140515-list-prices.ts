import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPricesResponseSchema, TldNameSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515ListPrices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.ListPrices',
    description:
      '<p>Lists the following prices for either all the TLDs supported by Route 53, or the specified TLD:</p> <ul> <li> <p>Registration</p> </li> <li> <p>Transfer</p> </li> <li> <p>Owner change</p> </li> <li> <p>Domain renewal</p> </li> <li> <p>Domain restoration</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Tld: z
        .intersection(
          TldNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The TLD for which you want to receive the pricing information. For example. <code>.net</code>.</p> <p>If a <code>Tld</code> value is not provided, a list of prices for all TLDs supported by Route 53 is returned.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListPricesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
