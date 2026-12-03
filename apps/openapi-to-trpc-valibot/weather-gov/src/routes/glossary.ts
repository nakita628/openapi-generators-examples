import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonLdContextSchema } from '../components'

const t = initTRPC.create()

export const glossaryRouter = t.router({
  getGlossary: t.procedure
    .output(
      v.partial(
        v.object({
          '@context': JsonLdContextSchema,
          glossary: v.pipe(
            v.array(
              v.partial(
                v.object({
                  term: v.pipe(v.string(), v.description('The term being defined')),
                  definition: v.pipe(v.string(), v.description('A definition for the term')),
                }),
              ),
            ),
            v.description('A list of glossary terms'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
