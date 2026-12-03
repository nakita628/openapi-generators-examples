import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { WorkflowVersionWithCursorSchema } from '../components'

const t = initTRPC.create()

export const workflowversionsRouter = t.router({
  getWorkflowversions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowID: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowVersionId: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkflowVersionWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowversions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflowId: Schema.String, commit: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowversionsWorkflowVersionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflowVersionId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          workflowId: Schema.String,
          name: Schema.String,
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          status: Schema.Literals([
            'created',
            'building',
            'registering',
            'build_failed',
            'registration_failed',
            'ready',
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
