import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PositionSchema } from '../components'

const t = initTRPC.create()

export const creatorRolesRouter = t.router({
  getCreatorRoles: t.procedure
    .input(z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PositionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
