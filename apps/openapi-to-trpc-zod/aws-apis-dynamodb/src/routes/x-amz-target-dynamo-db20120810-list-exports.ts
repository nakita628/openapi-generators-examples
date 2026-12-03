import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListExportsOutputSchema, TableArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListExportsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListExports: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TableArn: z
          .intersection(
            TableArnSchema,
            z
              .any()
              .meta({
                description: 'The Amazon Resource Name (ARN) associated with the exported table.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListExportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
