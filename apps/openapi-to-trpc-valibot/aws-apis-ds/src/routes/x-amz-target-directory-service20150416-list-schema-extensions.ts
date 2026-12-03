import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DirectoryIdSchema, ListSchemaExtensionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListSchemaExtensionsRouter = t.router({
  postXAmzTargetDirectoryService20150416ListSchemaExtensions: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the directory from which to retrieve the schema extension information.',
            ),
          ),
        ]),
      }),
    )
    .output(ListSchemaExtensionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
