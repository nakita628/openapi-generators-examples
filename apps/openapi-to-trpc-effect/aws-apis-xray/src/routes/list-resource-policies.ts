import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListResourcePoliciesResultSchema } from '../components'

const t = initTRPC.create()

export const ListResourcePoliciesRouter = t.router({
  postListResourcePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ListResourcePoliciesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
