import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeResourceRouter = t.router({
  postDescribeResource: t.procedure
    .input(v.object({ ResourceArn: v.pipe(v.string(), v.description('The resource ARN.')) }))
    .output(DescribeResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
