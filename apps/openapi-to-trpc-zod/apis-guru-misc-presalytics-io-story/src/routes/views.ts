import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ViewSchema } from '../components'

const t = initTRPC.create()

export const viewsRouter = t.router({
  getViewsViewId: t.procedure
    .input(z.object({ view_id: z.uuid() }))
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteViewsViewId: t.procedure.input(z.object({ view_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
