import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExtensionSchema } from '../components'

const t = initTRPC.create()

export const userExtensionsRouter = t.router({
  getUserExtensions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ExtensionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
