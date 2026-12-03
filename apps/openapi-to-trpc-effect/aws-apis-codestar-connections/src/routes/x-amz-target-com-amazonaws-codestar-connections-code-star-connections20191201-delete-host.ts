import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteHostInputSchema, DeleteHostOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHost: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteHostInputSchema))
      .output(Schema.toStandardSchemaV1(DeleteHostOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
