import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StopScreenshotSuccessSchema } from '../components'

const t = initTRPC.create()

export const stopRouter = t.router({
  putStopTestId: t.procedure
    .input(v.object({ test_id: v.string() }))
    .output(StopScreenshotSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
