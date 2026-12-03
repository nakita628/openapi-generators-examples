import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSchemaVersionsResponseSchema, SchemaIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListSchemaVersionsRouter = t.router({
  postXAmzTargetAWSGlueListSchemaVersions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        SchemaId: v.intersect([
          SchemaIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    )
    .output(ListSchemaVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
