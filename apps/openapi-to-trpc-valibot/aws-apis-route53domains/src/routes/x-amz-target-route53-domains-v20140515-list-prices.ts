import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPricesResponseSchema, TldNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ListPricesRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ListPrices: t.procedure
    .input(
      v.partial(
        v.object({
          MaxItems: v.string(),
          Marker: v.string(),
          Tld: v.intersect([
            TldNameSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The TLD for which you want to receive the pricing information. For example. <code>.net</code>.</p> <p>If a <code>Tld</code> value is not provided, a list of prices for all TLDs supported by Route 53 is returned.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListPricesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
