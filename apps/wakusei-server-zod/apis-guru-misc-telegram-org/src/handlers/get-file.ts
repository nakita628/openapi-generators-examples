import { os } from '@orpc/server'
import * as z from 'zod'
import { FileSchema } from '../components'

export const postGetFile = os
  .route({
    method: 'POST',
    path: '/getFile',
    description:
      'Use this method to get basic info about a file and prepare it for downloading. For the moment, bots can download files of up to 20MB in size. On success, a [File](https://core.telegram.org/bots/api/#file) object is returned. The file can then be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`, where `<file_path>` is taken from the response. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile) again.',
  })
  .input(
    z.object({ file_id: z.string().meta({ description: 'File identifier to get info about' }) }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: FileSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
