import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetOutcomesResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetOutcomesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetOutcomes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          name: v.intersect([
            IdentifierSchema,
            v.pipe(v.any(), v.description('The name of the outcome or outcomes to get.')),
          ]),
        }),
      ),
    )
    .output(GetOutcomesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
