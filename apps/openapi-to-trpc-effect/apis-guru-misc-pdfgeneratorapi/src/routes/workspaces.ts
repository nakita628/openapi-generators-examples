import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WorkspaceSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesWorkspaceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ response: Schema.optionalKey(WorkspaceSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response: Schema.optionalKey(
            Schema.Struct({
              success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
