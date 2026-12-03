import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ColorSchema, PossibleListsSchema } from '../components'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNames: t.procedure
    .input(z.object({ name: z.string(), list: PossibleListsSchema.exactOptional() }))
    .output(
      z.object({
        colors: z.array(ColorSchema).exactOptional(),
        paletteTitle: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
