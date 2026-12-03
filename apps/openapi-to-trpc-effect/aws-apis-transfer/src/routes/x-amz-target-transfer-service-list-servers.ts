import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListServersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListServersRouter = t.router({
  postXAmzTargetTransferServiceListServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListServersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
