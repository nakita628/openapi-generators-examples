import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPreparedStatementsOutputSchema, WorkGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListPreparedStatementsRouter = t.router({
  postXAmzTargetAmazonAthenaListPreparedStatements: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkGroup: z.intersection(
          WorkGroupNameSchema,
          z.any().meta({ description: 'The workgroup to list the prepared statements for.' }),
        ),
      }),
    )
    .output(ListPreparedStatementsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
