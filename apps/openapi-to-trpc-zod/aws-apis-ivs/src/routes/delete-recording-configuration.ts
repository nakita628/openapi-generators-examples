import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const DeleteRecordingConfigurationRouter = t.router({
  postDeleteRecordingConfiguration: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
          .min(0)
          .max(128)
          .meta({ description: 'ARN of the recording configuration to be deleted.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
