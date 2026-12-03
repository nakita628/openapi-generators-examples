import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActivitiesSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistory: t.procedure
    .input(z.object({ offset: z.int32().exactOptional(), limit: z.int32().exactOptional() }))
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
