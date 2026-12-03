import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDownloadDBLogFilePortion = os
  .route({
    method: 'GET',
    path: '/#Action=DownloadDBLogFilePortion',
    description:
      "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBInstanceIdentifier: v.string(),
      LogFileName: v.string(),
      Marker: v.optional(v.string()),
      NumberOfLines: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Action: v.literal('DownloadDBLogFilePortion'),
      Version: v.literal('2014-10-31'),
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
    v.object({
      NumberOfLines: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DownloadDBLogFilePortion'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
