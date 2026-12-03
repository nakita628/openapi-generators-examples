import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteApplicationOutputRequestSchema,
  DeleteApplicationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DeleteApplicationOutputRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814DeleteApplicationOutput: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApplicationOutputRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteApplicationOutputResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
