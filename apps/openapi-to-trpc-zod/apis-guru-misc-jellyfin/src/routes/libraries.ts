import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LibraryOptionsResultDtoSchema } from '../components'

const t = initTRPC.create()

export const LibrariesRouter = t.router({
  getLibrariesAvailableOptions: t.procedure
    .input(
      z.object({
        libraryContentType: z
          .string()
          .nullable()
          .meta({ description: 'Library content type.' })
          .exactOptional(),
        isNewLibrary: z
          .boolean()
          .meta({ description: 'Whether this is a new library.' })
          .exactOptional(),
      }),
    )
    .output(LibraryOptionsResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
