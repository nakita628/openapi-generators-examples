import { initTRPC, TRPCError } from '@trpc/server'
import {
  LabelParameterVersionRequestSchema,
  LabelParameterVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMLabelParameterVersionRouter = t.router({
  postXAmzTargetAmazonSSMLabelParameterVersion: t.procedure
    .input(LabelParameterVersionRequestSchema)
    .output(LabelParameterVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
