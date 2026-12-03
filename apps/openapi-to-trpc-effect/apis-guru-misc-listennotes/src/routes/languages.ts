import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLanguagesResponseSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .output(Schema.toStandardSchemaV1(GetLanguagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
