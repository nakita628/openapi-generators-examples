import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionTypeSchema, LibraryOptionsResultDtoSchema } from '../components'

const t = initTRPC.create()

export const LibrariesRouter = t.router({
  getLibrariesAvailableOptions: t.procedure
    .input(
      z.object({
        libraryContentType: CollectionTypeSchema.exactOptional(),
        isNewLibrary: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(LibraryOptionsResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
