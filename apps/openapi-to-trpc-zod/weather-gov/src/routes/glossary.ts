import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonLdContextSchema } from '../components'

const t = initTRPC.create()

export const glossaryRouter = t.router({
  getGlossary: t.procedure
    .output(
      z.object({
        '@context': JsonLdContextSchema.exactOptional(),
        glossary: z
          .array(
            z.object({
              term: z.string().meta({ description: 'The term being defined' }).exactOptional(),
              definition: z
                .string()
                .meta({ description: 'A definition for the term' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'A list of glossary terms' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
