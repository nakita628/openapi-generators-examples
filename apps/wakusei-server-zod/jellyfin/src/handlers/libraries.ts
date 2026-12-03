import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionTypeSchema, LibraryOptionsResultDtoSchema } from '../components'

export const getLibrariesAvailableOptions = os
  .route({
    method: 'GET',
    path: '/Libraries/AvailableOptions',
    tags: ['Library'],
    summary: 'Gets the library options info.',
    successDescription: 'Library options info returned.',
  })
  .input(
    z.object({
      libraryContentType: CollectionTypeSchema.exactOptional(),
      isNewLibrary: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(LibraryOptionsResultDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
