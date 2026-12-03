import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SessionSchema, ViewSchema } from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessionsSessionId: t.procedure
    .input(z.object({ session_id: z.uuid(), include_relationships: z.boolean().exactOptional() }))
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsSessionId: t.procedure.input(z.object({ session_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSessionsSessionIdViews: t.procedure
    .input(z.object({ session_id: z.uuid() }))
    .output(z.array(ViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdViews: t.procedure
    .input(
      z.object({
        session_id: z.uuid(),
        activeMSecs: z.int().exactOptional(),
        additional: z.string().exactOptional(),
        endTime: z.iso.datetime({ offset: true }),
        pageNumber: z.int(),
        startTime: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
