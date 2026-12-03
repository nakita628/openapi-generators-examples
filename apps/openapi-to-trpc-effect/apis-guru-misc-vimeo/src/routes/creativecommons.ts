import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreativeCommonsSchema } from '../components'

const t = initTRPC.create()

export const creativecommonsRouter = t.router({
  getCreativecommons: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CreativeCommonsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
