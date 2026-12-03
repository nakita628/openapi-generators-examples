import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PersonSchema, PersonSingleSchema } from '../components'

const t = initTRPC.create()

export const creatorsRouter = t.router({
  getCreators: t.procedure
    .input(z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PersonSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreatorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PersonSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
