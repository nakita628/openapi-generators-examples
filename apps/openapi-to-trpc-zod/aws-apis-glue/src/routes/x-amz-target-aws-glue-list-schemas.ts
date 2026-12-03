import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSchemasResponseSchema, RegistryIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListSchemasRouter = t.router({
  postXAmzTargetAWSGlueListSchemas: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RegistryId: z
          .intersection(
            RegistryIdSchema,
            z
              .any()
              .meta({
                description:
                  'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
