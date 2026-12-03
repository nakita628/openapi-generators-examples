import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetConnectionInputSchema, GetConnectionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnection:
      t.procedure
        .input(Schema.toStandardSchemaV1(GetConnectionInputSchema))
        .output(Schema.toStandardSchemaV1(GetConnectionOutputSchema))
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
