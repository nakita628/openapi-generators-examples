import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ScreenshotPayloadSchema,
  ScreenshotTestResponseSchema,
  StartScreenshotSuccessSchema,
  ZippedScreenshotsSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(ScreenshotPayloadSchema)
    .output(StartScreenshotSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestId: t.procedure
    .input(z.object({ test_id: z.string() }))
    .output(ScreenshotTestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestIdZip: t.procedure
    .input(z.object({ test_id: z.string() }))
    .output(ZippedScreenshotsSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
