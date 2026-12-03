import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  putFilesFilename: oc
    .route({ method: 'PUT', path: '/files/{filename}' })
    .input(z.object({ filename: z.string() })),
}
