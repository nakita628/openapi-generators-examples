import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      libraryContentType: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Library content type.')),
      ),
      isNewLibrary: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether this is a new library.'),
        ),
      ),
    }),
  )
  .output(LibraryOptionsResultDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
