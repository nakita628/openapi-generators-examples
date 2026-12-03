import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSchemasResponseSchema, RegistryIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListSchemasRouter = t.router({
  postXAmzTargetAWSGlueListSchemas: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          RegistryId: v.intersect([
            RegistryIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
