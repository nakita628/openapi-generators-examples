import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDownloadDBLogFilePortion = os
  .route({
    method: 'GET',
    path: '/#Action=DownloadDBLogFilePortion',
    description:
      "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      LogFileName: z.string(),
      Marker: z.string().exactOptional(),
      NumberOfLines: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('DownloadDBLogFilePortion'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDownloadDBLogFilePortion = os
  .route({
    method: 'POST',
    path: '/#Action=DownloadDBLogFilePortion',
    description:
      "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      NumberOfLines: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DownloadDBLogFilePortion'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
