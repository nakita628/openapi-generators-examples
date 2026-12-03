import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, PrioritySchema } from '../components'

const t = initTRPC.create()

export const prioritiesRouter = t.router({
  getPriorities: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ priorities: z.array(PrioritySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
