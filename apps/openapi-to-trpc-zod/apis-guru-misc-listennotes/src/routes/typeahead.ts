import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TypeaheadResponseSchema } from '../components'

const t = initTRPC.create()

export const typeaheadRouter = t.router({
  getTypeahead: t.procedure
    .input(
      z.object({
        q: z.string().meta({ examples: ['star wars'] }),
        show_podcasts: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        show_genres: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        safe_mode: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(TypeaheadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
