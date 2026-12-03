import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LabelParameterVersionRequestSchema,
  LabelParameterVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMLabelParameterVersionRouter = t.router({
  postXAmzTargetAmazonSSMLabelParameterVersion: t.procedure
    .input(Schema.toStandardSchemaV1(LabelParameterVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(LabelParameterVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
