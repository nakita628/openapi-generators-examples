import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityMailFromDomainAttributesRouter = t.router({
  getActionGetIdentityMailFromDomainAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Identities: Schema.Array(IdentitySchema),
          Action: Schema.Literal('GetIdentityMailFromDomainAttributes'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityMailFromDomainAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetIdentityMailFromDomainAttributes'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
