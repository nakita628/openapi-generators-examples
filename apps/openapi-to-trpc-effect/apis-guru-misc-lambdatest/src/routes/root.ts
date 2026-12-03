import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ScreenshotPayloadSchema,
  ScreenshotTestResponseSchema,
  StartScreenshotSuccessSchema,
  ZippedScreenshotsSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(Schema.toStandardSchemaV1(ScreenshotPayloadSchema))
    .output(Schema.toStandardSchemaV1(StartScreenshotSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ test_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScreenshotTestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestIdZip: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ test_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ZippedScreenshotsSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
