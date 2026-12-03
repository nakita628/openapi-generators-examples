import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ test_id: v.string() }))
    .output(ScreenshotTestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestIdZip: t.procedure
    .input(v.object({ test_id: v.string() }))
    .output(ZippedScreenshotsSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
