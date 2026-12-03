import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TimestampSchema, ViewBillingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ViewBillingRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ViewBilling: t.procedure
    .input(
      v.partial(
        v.object({
          MaxItems: v.string(),
          Marker: v.string(),
          Start: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
              ),
            ),
          ]),
          End: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ViewBillingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
