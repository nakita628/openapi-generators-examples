import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CollectionTypeSchema, LibraryOptionsResultDtoSchema } from '../components'

const t = initTRPC.create()

export const LibrariesRouter = t.router({
  getLibrariesAvailableOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryContentType: Schema.optionalKey(CollectionTypeSchema),
          isNewLibrary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibraryOptionsResultDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
