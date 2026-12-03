import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IdentityValidationSchema, IdentityValidationWritableSchema } from '../components'

const t = initTRPC.create()

export const identityValidationRouter = t.router({
  postIdentityValidation: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityValidationWritableSchema))
    .output(Schema.toStandardSchemaV1(IdentityValidationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
