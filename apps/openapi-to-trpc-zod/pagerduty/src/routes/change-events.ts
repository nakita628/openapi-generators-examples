import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChangeEventSchema } from '../components'

const t = initTRPC.create()

export const changeEventsRouter = t.router({
  getChangeEvents: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'integration_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        since: z.iso
          .datetime({ offset: true })
          .regex(/YYYY-MM-DDThh:mm:ssZ/)
          .exactOptional(),
        until: z.iso
          .datetime({ offset: true })
          .regex(/YYYY-MM-DDThh:mm:ssZ/)
          .exactOptional(),
      }),
    )
    .output(z.object({ change_events: z.array(ChangeEventSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangeEvents: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChangeEventsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ change_event: ChangeEventSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChangeEventsId: t.procedure
    .input(z.object({ id: z.string(), change_event: ChangeEventSchema }))
    .output(z.object({ change_event: ChangeEventSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
