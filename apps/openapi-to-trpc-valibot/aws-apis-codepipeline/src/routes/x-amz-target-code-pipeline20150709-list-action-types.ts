import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AWSRegionNameSchema, ActionOwnerSchema, ListActionTypesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListActionTypesRouter = t.router({
  postXAmzTargetCodePipeline20150709ListActionTypes: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          actionOwnerFilter: v.intersect([
            ActionOwnerSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the list of action types to those created by a specified entity.',
              ),
            ),
          ]),
          regionFilter: v.intersect([
            AWSRegionNameSchema,
            v.pipe(v.any(), v.description('The Region to filter on for the list of action types.')),
          ]),
        }),
      ),
    )
    .output(ListActionTypesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
