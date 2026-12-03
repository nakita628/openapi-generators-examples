import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSchemaVersionsResponseSchema, SchemaIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListSchemaVersionsRouter = t.router({
  postXAmzTargetAWSGlueListSchemaVersions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SchemaId: z.intersection(
          SchemaIdSchema,
          z
            .any()
            .meta({
              description:
                '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
            }),
        ),
      }),
    )
    .output(ListSchemaVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
