import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  putFilesFilename: oc
    .route({ method: 'PUT', path: '/files/{filename}' })
    .input(v.object({ filename: v.string() })),
}
