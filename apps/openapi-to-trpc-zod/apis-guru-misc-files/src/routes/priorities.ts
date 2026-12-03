import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PriorityEntitySchema } from '../components'

const t = initTRPC.create()

export const prioritiesRouter = t.router({
  getPriorities: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        path: z.string(),
      }),
    )
    .output(z.array(PriorityEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
