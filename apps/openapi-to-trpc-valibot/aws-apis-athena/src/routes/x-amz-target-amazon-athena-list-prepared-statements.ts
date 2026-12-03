import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPreparedStatementsOutputSchema, WorkGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListPreparedStatementsRouter = t.router({
  postXAmzTargetAmazonAthenaListPreparedStatements: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        WorkGroup: v.intersect([
          WorkGroupNameSchema,
          v.pipe(v.any(), v.description('The workgroup to list the prepared statements for.')),
        ]),
      }),
    )
    .output(ListPreparedStatementsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
