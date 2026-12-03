import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StopScreenshotSuccessSchema } from '../components'

const t = initTRPC.create()

export const stopRouter = t.router({
  putStopTestId: t.procedure
    .input(z.object({ test_id: z.string() }))
    .output(StopScreenshotSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
