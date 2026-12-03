import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLagsRequestSchema, LagsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeLagsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeLags: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLagsRequestSchema))
    .output(Schema.toStandardSchemaV1(LagsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
