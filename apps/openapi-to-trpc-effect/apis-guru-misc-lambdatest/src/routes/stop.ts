import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopScreenshotSuccessSchema } from '../components'

const t = initTRPC.create()

export const stopRouter = t.router({
  putStopTestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ test_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(StopScreenshotSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
