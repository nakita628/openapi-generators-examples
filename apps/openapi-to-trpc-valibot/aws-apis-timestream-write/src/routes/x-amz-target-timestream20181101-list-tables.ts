import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTablesResponseSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListTablesRouter = t.router({
  postXAmzTargetTimestream20181101ListTables: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          DatabaseName: v.intersect([
            ResourceNameSchema,
            v.pipe(v.any(), v.description('The name of the Timestream database.')),
          ]),
        }),
      ),
    )
    .output(ListTablesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
