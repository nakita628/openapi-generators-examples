import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiResponseSchema,
  BaseEventActionOptionsSchema,
  BaseEventActionSchema,
  EventActionTypesSchema,
} from '../components'

const t = initTRPC.create()

export const eventactionsRouter = t.router({
  getEventactions: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    )
    .output(v.array(BaseEventActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventactions: t.procedure
    .input(
      v.partial(
        v.object({
          confidential_data: v.pipe(v.number(), v.integer()),
          id: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          name: v.pipe(v.string(), v.description('unique name')),
          description: v.pipe(v.string(), v.description('optional description')),
          type: EventActionTypesSchema,
          options: BaseEventActionOptionsSchema,
          rules: v.pipe(
            v.array(v.string()),
            v.description('list of event rules names associated with this action'),
          ),
        }),
      ),
    )
    .output(BaseEventActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventactionsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        confidential_data: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(BaseEventActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventactionsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('optional description'))),
        type: v.optional(EventActionTypesSchema),
        options: v.optional(BaseEventActionOptionsSchema),
        rules: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('list of event rules names associated with this action'),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventactionsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
