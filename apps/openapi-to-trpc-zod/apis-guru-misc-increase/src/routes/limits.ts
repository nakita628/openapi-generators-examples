import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateALimitParametersSchema, LimitListSchema, LimitSchema } from '../components'

const t = initTRPC.create()

export const limitsRouter = t.router({
  getLimits: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        model_id: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The model to retrieve limits for.' })
          .exactOptional(),
        status: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The status to retrieve limits for.' })
          .exactOptional(),
      }),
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
      z.object({
        limit_id: z.string().meta({ description: 'The identifier of the Limit to retrieve.' }),
      }),
    )
    .output(LimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLimitsLimitId: t.procedure
    .input(
      z.object({
        limit_id: z.string().meta({ description: 'The limit to update.' }),
        status: z
          .enum(['inactive', 'active'])
          .meta({ description: 'The status to update the limit with.' }),
      }),
    )
    .output(LimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
