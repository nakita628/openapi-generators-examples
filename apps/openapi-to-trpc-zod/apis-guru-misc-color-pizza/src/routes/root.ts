import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ColorSchema, PossibleListsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      z.object({
        list: PossibleListsSchema.exactOptional(),
        values: z.string().exactOptional(),
        noduplicates: z.boolean().exactOptional(),
      }),
    )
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
