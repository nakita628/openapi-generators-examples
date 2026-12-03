import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddApplicationOutputRequestSchema,
  AddApplicationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814AddApplicationOutputRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814AddApplicationOutput: t.procedure
    .input(Schema.toStandardSchemaV1(AddApplicationOutputRequestSchema))
    .output(Schema.toStandardSchemaV1(AddApplicationOutputResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
