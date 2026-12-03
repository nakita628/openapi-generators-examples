import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDownloadDBLogFilePortion = os
  .route({
    method: 'GET',
    path: '/#Action=DownloadDBLogFilePortion',
    description:
      "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      DBInstanceIdentifier: type('string'),
      LogFileName: type('string'),
      'Marker?': type('string'),
      'NumberOfLines?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'DownloadDBLogFilePortion'"),
      Version: type("'2014-10-31'"),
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
    type({
      'NumberOfLines?': type('string'),
      'Marker?': type('string'),
      Action: type("'DownloadDBLogFilePortion'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
