import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ListInfrastructureConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListInfrastructureConfigurationsRouter = t.router({
  postListInfrastructureConfigurations: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .min(1)
          .max(10)
          .meta({ description: 'You can filter on <code>name</code> to streamline results.' })
          .exactOptional(),
      }),
    )
    .output(ListInfrastructureConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
