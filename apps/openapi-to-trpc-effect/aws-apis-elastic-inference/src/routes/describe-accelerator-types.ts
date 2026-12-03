import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAcceleratorTypesResponseSchema } from '../components'

const t = initTRPC.create()

export const describeAcceleratorTypesRouter = t.router({
  getDescribeAcceleratorTypes: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeAcceleratorTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
