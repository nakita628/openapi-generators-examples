import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListMemberAccountsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceListMemberAccountsRouter = t.router({
  postXAmzTargetMacieServiceListMemberAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMemberAccountsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
