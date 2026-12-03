import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetHostInputSchema, GetHostOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHost: t.procedure
      .input(Schema.toStandardSchemaV1(GetHostInputSchema))
      .output(Schema.toStandardSchemaV1(GetHostOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
