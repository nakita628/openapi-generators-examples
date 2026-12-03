import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListExportsOutputSchema, TableArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListExportsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListExports: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          TableArn: v.intersect([
            TableArnSchema,
            v.pipe(
              v.any(),
              v.description('The Amazon Resource Name (ARN) associated with the exported table.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListExportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
