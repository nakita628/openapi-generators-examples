import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListWebsiteCertificateAuthoritiesResponseSchema } from '../components'

const t = initTRPC.create()

export const listWebsiteCertificateAuthoritiesRouter = t.router({
  postListWebsiteCertificateAuthorities: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(ListWebsiteCertificateAuthoritiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
