import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TimestampSchema, ViewBillingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ViewBillingRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ViewBilling: t.procedure
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Start: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
              }),
          )
          .exactOptional(),
        End: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ViewBillingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
