import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEntityRecognizerRequestSchema,
  DeleteEntityRecognizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteEntityRecognizerRouter = t.router({
  postXAmzTargetComprehend20171127DeleteEntityRecognizer: t.procedure
    .input(DeleteEntityRecognizerRequestSchema)
    .output(DeleteEntityRecognizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
