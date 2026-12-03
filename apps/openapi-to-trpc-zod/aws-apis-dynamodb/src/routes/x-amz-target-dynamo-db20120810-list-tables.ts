import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTablesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListTablesRouter = t.router({
  postXAmzTargetDynamoDB20120810ListTables: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        ExclusiveStartTableName: z.string().exactOptional(),
      }),
    )
    .output(ListTablesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
