import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const shakespeareRouter = t.router({
  getShakespeareGenerateInsult: t.procedure
    .input(v.partial(v.object({ limit: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShakespeareGenerateLoremIpsum: t.procedure
    .input(v.partial(v.object({ type: v.string(), limit: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShakespeareGenerateName: t.procedure
    .input(v.partial(v.object({ variation: v.string(), limit: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShakespeareQuote: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShakespeareTranslate: t.procedure.input(v.object({ text: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
