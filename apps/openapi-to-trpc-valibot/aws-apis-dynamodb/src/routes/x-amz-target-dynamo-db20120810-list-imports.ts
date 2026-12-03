import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListImportsOutputSchema, TableArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListImportsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListImports: t.procedure
    .input(
      v.partial(
        v.object({
          PageSize: v.string(),
          NextToken: v.string(),
          TableArn: v.intersect([
            TableArnSchema,
            v.pipe(
              v.any(),
              v.description(
                ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListImportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
