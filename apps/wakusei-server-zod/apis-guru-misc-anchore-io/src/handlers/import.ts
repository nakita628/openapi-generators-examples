import { os } from '@orpc/server'
import { AnchoreImageListSchema } from '../components'

export const postImportImages = os
  .route({
    method: 'POST',
    path: '/import/images',
    tags: ['Import'],
    summary:
      'Import an anchore image tar.gz archive file. This is a deprecated API replaced by the "/imports/images" route',
    successDescription: 'Successfully imported image to the engine',
  })
  .output(AnchoreImageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
