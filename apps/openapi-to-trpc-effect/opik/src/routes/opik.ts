import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ValidatedTokenSchema } from '../components'

const t = initTRPC.create()

export const opikRouter = t.router({
  postOpikAuthOauth: t.procedure
    .output(Schema.toStandardSchemaV1(ValidatedTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
