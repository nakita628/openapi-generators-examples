import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV3MediaFileId = os
  .route({
    method: 'GET',
    path: '/v3/media/{file_id}',
    summary: 'Get report data',
    description:
      'Download a zipped archive of the rendered report. The file is available for download for 72 hours.<br> The zip file will be named `<PRODUCT>_<REPORT_ID>.zip`<br> The csv file in the zip archive will be named as `report_<PRODUCT>_<ACCOUNT_ID>_<DATE>.csv` the date will be formatted as `yyyyMMdd`.\n',
    successDescription: 'Zip file containing CSV files',
  })
  .input(
    v.object({
      file_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
