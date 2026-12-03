import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEncryptionConfigResultSchema } from '../components'

const t = initTRPC.create()

export const EncryptionConfigRouter = t.router({
  postEncryptionConfig: t.procedure
    .output(Schema.toStandardSchemaV1(GetEncryptionConfigResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
