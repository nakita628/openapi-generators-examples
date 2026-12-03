import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UnlabelParameterVersionRequestSchema,
  UnlabelParameterVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUnlabelParameterVersionRouter = t.router({
  postXAmzTargetAmazonSSMUnlabelParameterVersion: t.procedure
    .input(Schema.toStandardSchemaV1(UnlabelParameterVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(UnlabelParameterVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
