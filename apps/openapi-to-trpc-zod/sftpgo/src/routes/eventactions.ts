import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(BaseEventActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventactions: t.procedure
    .input(
      z.object({
        confidential_data: z.int().exactOptional(),
        id: z.int32().min(1).exactOptional(),
        name: z.string().meta({ description: 'unique name' }).exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        type: EventActionTypesSchema.exactOptional(),
        options: BaseEventActionOptionsSchema.exactOptional(),
        rules: z
          .array(z.string())
          .meta({ description: 'list of event rules names associated with this action' })
          .exactOptional(),
      }),
    )
    .output(BaseEventActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventactionsName: t.procedure
    .input(z.object({ name: z.string(), confidential_data: z.int().exactOptional() }))
    .output(BaseEventActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventactionsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        id: z.int32().min(1).exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        type: EventActionTypesSchema.exactOptional(),
        options: BaseEventActionOptionsSchema.exactOptional(),
        rules: z
          .array(z.string())
          .meta({ description: 'list of event rules names associated with this action' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventactionsName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
