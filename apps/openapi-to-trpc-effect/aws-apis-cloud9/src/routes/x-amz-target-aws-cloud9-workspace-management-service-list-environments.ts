import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEnvironmentsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEnvironmentsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
