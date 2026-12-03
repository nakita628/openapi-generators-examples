import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  putFilesFilename: oc
    .route({ method: 'PUT', path: '/files/{filename}' })
    .input(type({ filename: type('string') })),
}
