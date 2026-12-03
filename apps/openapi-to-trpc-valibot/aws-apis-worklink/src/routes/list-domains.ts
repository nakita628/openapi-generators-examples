import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDomainsResponseSchema } from '../components'

const t = initTRPC.create()

export const listDomainsRouter = t.router({
  postListDomains: t.procedure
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
    .output(ListDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
