import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollectionTypeSchema, LibraryOptionsResultDtoSchema } from '../components'

const t = initTRPC.create()

export const LibrariesRouter = t.router({
  getLibrariesAvailableOptions: t.procedure
    .input(
      v.object({
        libraryContentType: v.optional(CollectionTypeSchema),
        isNewLibrary: v.optional(v.boolean(), false),
      }),
    )
    .output(LibraryOptionsResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
