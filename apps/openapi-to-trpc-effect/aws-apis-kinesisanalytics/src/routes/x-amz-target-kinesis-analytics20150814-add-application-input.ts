import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddApplicationInputRequestSchema, AddApplicationInputResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814AddApplicationInputRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814AddApplicationInput: t.procedure
    .input(Schema.toStandardSchemaV1(AddApplicationInputRequestSchema))
    .output(Schema.toStandardSchemaV1(AddApplicationInputResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
