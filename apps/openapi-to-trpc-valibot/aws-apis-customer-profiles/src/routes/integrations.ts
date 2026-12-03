import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAccountIntegrationsResponseSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  postIntegrations: t.procedure
    .input(
      v.object({
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        'include-hidden': v.optional(v.boolean()),
        Uri: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The URI of the S3 bucket or any other type of data source.'),
        ),
      }),
    )
    .output(ListAccountIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
