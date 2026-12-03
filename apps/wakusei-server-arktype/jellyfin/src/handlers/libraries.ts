import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'libraryContentType?': CollectionTypeSchema,
      'isNewLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(LibraryOptionsResultDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
