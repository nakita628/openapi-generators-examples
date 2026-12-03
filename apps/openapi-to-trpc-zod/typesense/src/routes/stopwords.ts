import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ setId: z.string() }))
    .output(StopwordsSetRetrieveSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStopwordsSetId: t.procedure
    .input(
      z.object({
        setId: z.string(),
        stopwords: z.array(z.string()),
        locale: z.string().exactOptional(),
      }),
    )
    .output(StopwordsSetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStopwordsSetId: t.procedure
    .input(z.object({ setId: z.string() }))
    .output(z.object({ id: z.string() }).meta({ examples: ['{"id": "countries"}\n'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
