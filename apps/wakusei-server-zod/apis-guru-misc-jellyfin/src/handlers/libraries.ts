import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      libraryContentType: z
        .string()
        .nullable()
        .meta({ description: 'Library content type.' })
        .exactOptional(),
      isNewLibrary: z
        .stringbool()
        .meta({ description: 'Whether this is a new library.' })
        .exactOptional(),
    }),
  )
  .output(LibraryOptionsResultDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
