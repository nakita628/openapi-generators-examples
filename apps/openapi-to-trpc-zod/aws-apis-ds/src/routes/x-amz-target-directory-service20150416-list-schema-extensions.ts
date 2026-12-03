import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DirectoryIdSchema, ListSchemaExtensionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListSchemaExtensionsRouter = t.router({
  postXAmzTargetDirectoryService20150416ListSchemaExtensions: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the directory from which to retrieve the schema extension information.',
            }),
        ),
      }),
    )
    .output(ListSchemaExtensionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
