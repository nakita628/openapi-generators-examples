import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateHostInputSchema, UpdateHostOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHost: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateHostInputSchema))
      .output(Schema.toStandardSchemaV1(UpdateHostOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
