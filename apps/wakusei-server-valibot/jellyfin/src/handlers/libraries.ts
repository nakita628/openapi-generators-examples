import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      libraryContentType: v.optional(CollectionTypeSchema),
      isNewLibrary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(LibraryOptionsResultDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
