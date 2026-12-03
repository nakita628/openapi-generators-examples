import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityPoliciesRouter = t.router({
  getActionGetIdentityPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Identity: Schema.String,
          PolicyNames: Schema.Array(PolicyNameSchema),
          Action: Schema.Literal('GetIdentityPolicies'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetIdentityPolicies'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
