import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StartExportResponseSchema } from '../components'

const t = initTRPC.create()

export const StartExportRouter = t.router({
  postStartExport: t.procedure
    .input(
      z.object({
        s3Bucket: z
          .string()
          .regex(/^[a-zA-Z0-9.\-_]{1,255}$/)
          .meta({ description: 'Start export request s3 bucket.' }),
        s3BucketOwner: z
          .string()
          .regex(/[0-9]{12,}/)
          .length(12)
          .meta({ description: 'Start export request s3 bucket owner.' })
          .exactOptional(),
        s3Key: z
          .string()
          .regex(/^[^\x00]{1,1020}\.csv$/)
          .meta({ description: 'Start export request s3key.' }),
      }),
    )
    .output(StartExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
