import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListImportsOutputSchema, TableArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListImportsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListImports: t.procedure
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TableArn: z
          .intersection(
            TableArnSchema,
            z
              .any()
              .meta({
                description:
                  ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListImportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
