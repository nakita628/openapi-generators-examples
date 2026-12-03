import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTablesResponseSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListTablesRouter = t.router({
  postXAmzTargetTimestream20181101ListTables: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DatabaseName: z
          .intersection(
            ResourceNameSchema,
            z.any().meta({ description: 'The name of the Timestream database.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTablesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
