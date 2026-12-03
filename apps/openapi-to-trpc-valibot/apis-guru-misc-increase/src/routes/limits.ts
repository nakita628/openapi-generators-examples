import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateALimitParametersSchema, LimitListSchema, LimitSchema } from '../components'

const t = initTRPC.create()

export const limitsRouter = t.router({
  getLimits: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          model_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The model to retrieve limits for.'),
          ),
          status: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The status to retrieve limits for.'),
          ),
        }),
      ),
    )
    .output(LimitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLimits: t.procedure
    .input(CreateALimitParametersSchema)
    .output(LimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLimitsLimitId: t.procedure
    .input(
      v.object({
        limit_id: v.pipe(v.string(), v.description('The identifier of the Limit to retrieve.')),
      }),
    )
    .output(LimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLimitsLimitId: t.procedure
    .input(
      v.object({
        limit_id: v.pipe(v.string(), v.description('The limit to update.')),
        status: v.pipe(
          v.picklist(['inactive', 'active']),
          v.description('The status to update the limit with.'),
        ),
      }),
    )
    .output(LimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
