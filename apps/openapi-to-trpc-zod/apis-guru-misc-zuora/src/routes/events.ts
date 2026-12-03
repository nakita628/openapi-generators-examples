import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PostEventTriggerRequestSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsEventTriggers: t.procedure
    .input(
      z.object({
        baseObject: z.string().exactOptional(),
        eventTypeName: z.string().exactOptional(),
        active: z.string().exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).default(10).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventTriggers: t.procedure.input(PostEventTriggerRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventsEventTriggersId: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEventsEventTriggersId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        active: z.boolean().meta({ description: 'The status of the trigger.' }).exactOptional(),
        condition: z
          .string()
          .min(1)
          .max(5000)
          .meta({
            description:
              'The JEXL expression to be evaluated against object changes. See above for more information and an example.',
          })
          .exactOptional(),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'The description of the trigger.' })
          .exactOptional(),
        eventType: z
          .object({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description for the event type.' })
              .exactOptional(),
            displayName: z
              .string()
              .min(1)
              .max(500)
              .meta({ description: 'The display name for the event type.' })
              .exactOptional(),
          })
          .meta({ description: 'The type of events to be triggered.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventTriggersId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
