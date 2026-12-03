import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DomainNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDomainsRouter = t.router({
  getActionDescribeDomains: t.procedure
    .input(
      z.object({
        DomainNames: z
          .array(DomainNameSchema)
          .meta({ description: 'A list of domain names.' })
          .exactOptional(),
        Action: z.literal('DescribeDomains'),
        Version: z.literal('2013-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDomains: t.procedure
    .input(z.object({ Action: z.literal('DescribeDomains'), Version: z.literal('2013-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
