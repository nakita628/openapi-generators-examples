import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResource:
      t.procedure
        .input(Schema.toStandardSchemaV1(ListTagsForResourceInputSchema))
        .output(Schema.toStandardSchemaV1(ListTagsForResourceOutputSchema))
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
