import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAcceleratorTypesResponseSchema } from '../components'

const t = initTRPC.create()

export const describeAcceleratorTypesRouter = t.router({
  getDescribeAcceleratorTypes: t.procedure
    .output(DescribeAcceleratorTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
