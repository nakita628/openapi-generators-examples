import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConnectionInputSchema, DeleteConnectionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnection:
      t.procedure
        .input(Schema.toStandardSchemaV1(DeleteConnectionInputSchema))
        .output(Schema.toStandardSchemaV1(DeleteConnectionOutputSchema))
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
