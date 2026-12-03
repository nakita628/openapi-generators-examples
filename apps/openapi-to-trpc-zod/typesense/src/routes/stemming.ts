import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StemmingDictionarySchema } from '../components'

const t = initTRPC.create()

export const stemmingRouter = t.router({
  getStemmingDictionaries: t.procedure
    .output(
      z.object({
        dictionaries: z
          .array(z.string())
          .meta({ examples: [['irregular-plurals', 'company-terms']] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStemmingDictionariesDictionaryId: t.procedure
    .input(z.object({ dictionaryId: z.string() }))
    .output(StemmingDictionarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStemmingDictionariesImport: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z
          .string()
          .meta({
            examples: [
              '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
