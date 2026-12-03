import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  getMaintenance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceId: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
              }),
            ),
          ),
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
          state: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'scheduled',
                'in_progress',
                'user_fix_required',
                'cancelled',
                'succeeded',
                'failed',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema,
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMaintenanceMaintenanceRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maintenanceRunID: Schema.String.check(Schema.isPattern(/^mrn-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['mrn-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
          type: Schema.String,
          scheduledAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          pendingMaintenanceBy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'If present, the maintenance run cannot be scheduled for later than this date-time.',
            }),
          ),
          state: Schema.suspend(() => Paths1maintenanceGetParameters2SchemaItems),
          resourceId: Schema.suspend(() => Paths1maintenanceGetParameters0SchemaItems),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMaintenanceMaintenanceRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduledAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaintenanceMaintenanceRunIDTrigger: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
