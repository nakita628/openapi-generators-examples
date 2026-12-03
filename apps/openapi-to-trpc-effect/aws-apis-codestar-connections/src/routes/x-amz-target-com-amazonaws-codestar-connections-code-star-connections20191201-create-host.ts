import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateHostInputSchema, CreateHostOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHost: t.procedure
      .input(Schema.toStandardSchemaV1(CreateHostInputSchema))
      .output(Schema.toStandardSchemaV1(CreateHostOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
