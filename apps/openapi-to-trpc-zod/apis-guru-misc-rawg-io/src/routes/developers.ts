import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeveloperSchema, DeveloperSingleSchema } from '../components'

const t = initTRPC.create()

export const developersRouter = t.router({
  getDevelopers: t.procedure
    .input(z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(DeveloperSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevelopersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeveloperSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
