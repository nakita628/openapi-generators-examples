import { os } from '@orpc/server'
import { type } from 'arktype'
import { LibraryOptionsResultDtoSchema } from '../components'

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
      'libraryContentType?': type('string | null').describe('Library content type.'),
      'isNewLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this is a new library.'),
    }),
  )
  .output(LibraryOptionsResultDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
