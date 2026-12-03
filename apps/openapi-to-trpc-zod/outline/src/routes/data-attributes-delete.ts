import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dataAttributesDeleteRouter = t.router({
  postDataAttributesDelete: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }) }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
