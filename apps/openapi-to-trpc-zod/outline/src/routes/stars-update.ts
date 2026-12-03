import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsUpdateRouter = t.router({
  postStarsUpdate: t.procedure
    .input(z.object({ id: z.uuid(), index: z.string() }))
    .output(
      z.object({
        data: StarSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
