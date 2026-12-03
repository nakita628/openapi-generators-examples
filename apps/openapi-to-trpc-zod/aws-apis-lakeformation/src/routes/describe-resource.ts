import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeResourceRouter = t.router({
  postDescribeResource: t.procedure
    .input(z.object({ ResourceArn: z.string().meta({ description: 'The resource ARN.' }) }))
    .output(DescribeResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
