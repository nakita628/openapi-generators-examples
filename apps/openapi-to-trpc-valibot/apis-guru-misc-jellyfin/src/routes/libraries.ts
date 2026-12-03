import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LibraryOptionsResultDtoSchema } from '../components'

const t = initTRPC.create()

export const LibrariesRouter = t.router({
  getLibrariesAvailableOptions: t.procedure
    .input(
      v.partial(
        v.object({
          libraryContentType: v.pipe(
            v.nullable(v.string()),
            v.description('Library content type.'),
          ),
          isNewLibrary: v.pipe(v.boolean(), v.description('Whether this is a new library.')),
        }),
      ),
    )
    .output(LibraryOptionsResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
