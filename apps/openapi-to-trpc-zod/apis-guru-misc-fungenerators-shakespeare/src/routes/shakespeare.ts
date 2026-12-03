import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const shakespeareRouter = t.router({
  getShakespeareGenerateInsult: t.procedure
    .input(z.object({ limit: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShakespeareGenerateLoremIpsum: t.procedure
    .input(z.object({ type: z.string().exactOptional(), limit: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShakespeareGenerateName: t.procedure
    .input(z.object({ variation: z.string().exactOptional(), limit: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShakespeareQuote: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShakespeareTranslate: t.procedure.input(z.object({ text: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
