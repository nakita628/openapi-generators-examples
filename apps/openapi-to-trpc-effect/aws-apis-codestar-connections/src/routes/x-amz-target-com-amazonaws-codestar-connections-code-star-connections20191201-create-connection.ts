import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateConnectionInputSchema, CreateConnectionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnection:
      t.procedure
        .input(Schema.toStandardSchemaV1(CreateConnectionInputSchema))
        .output(Schema.toStandardSchemaV1(CreateConnectionOutputSchema))
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
