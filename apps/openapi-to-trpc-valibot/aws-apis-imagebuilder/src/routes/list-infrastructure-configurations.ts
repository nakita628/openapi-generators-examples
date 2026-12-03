import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListInfrastructureConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListInfrastructureConfigurationsRouter = t.router({
  postListInfrastructureConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description('You can filter on <code>name</code> to streamline results.'),
          ),
        }),
      ),
    )
    .output(ListInfrastructureConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
