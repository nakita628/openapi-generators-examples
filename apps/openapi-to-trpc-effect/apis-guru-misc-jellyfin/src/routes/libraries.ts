import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LibraryOptionsResultDtoSchema } from '../components'

const t = initTRPC.create()

export const LibrariesRouter = t.router({
  getLibrariesAvailableOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryContentType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Library content type.' }),
          ),
          isNewLibrary: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this is a new library.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibraryOptionsResultDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
