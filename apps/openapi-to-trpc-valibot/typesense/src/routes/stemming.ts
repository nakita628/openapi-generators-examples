import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StemmingDictionarySchema } from '../components'

const t = initTRPC.create()

export const stemmingRouter = t.router({
  getStemmingDictionaries: t.procedure
    .output(
      v.partial(
        v.object({
          dictionaries: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['irregular-plurals', 'company-terms']] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStemmingDictionariesDictionaryId: t.procedure
    .input(v.object({ dictionaryId: v.string() }))
    .output(StemmingDictionarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStemmingDictionariesImport: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
