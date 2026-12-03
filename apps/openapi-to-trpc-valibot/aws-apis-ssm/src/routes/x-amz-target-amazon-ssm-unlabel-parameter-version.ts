import { initTRPC, TRPCError } from '@trpc/server'
import {
  UnlabelParameterVersionRequestSchema,
  UnlabelParameterVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUnlabelParameterVersionRouter = t.router({
  postXAmzTargetAmazonSSMUnlabelParameterVersion: t.procedure
    .input(UnlabelParameterVersionRequestSchema)
    .output(UnlabelParameterVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
