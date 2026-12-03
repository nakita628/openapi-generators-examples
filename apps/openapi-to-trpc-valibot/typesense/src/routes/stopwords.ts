import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  StopwordsSetRetrieveSchemaSchema,
  StopwordsSetSchemaSchema,
  StopwordsSetsRetrieveAllSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const stopwordsRouter = t.router({
  getStopwords: t.procedure.output(StopwordsSetsRetrieveAllSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStopwordsSetId: t.procedure
    .input(v.object({ setId: v.string() }))
    .output(StopwordsSetRetrieveSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStopwordsSetId: t.procedure
    .input(
      v.object({
        setId: v.string(),
        stopwords: v.array(v.string()),
        locale: v.optional(v.string()),
      }),
    )
    .output(StopwordsSetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStopwordsSetId: t.procedure
    .input(v.object({ setId: v.string() }))
    .output(
      v.pipe(v.object({ id: v.string() }), v.metadata({ examples: ['{"id": "countries"}\n'] })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
