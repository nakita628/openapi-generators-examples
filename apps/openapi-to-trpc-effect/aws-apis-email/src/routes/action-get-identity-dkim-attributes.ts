import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityDkimAttributesRouter = t.router({
  getActionGetIdentityDkimAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Identities: Schema.Array(IdentitySchema),
          Action: Schema.Literal('GetIdentityDkimAttributes'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityDkimAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetIdentityDkimAttributes'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
