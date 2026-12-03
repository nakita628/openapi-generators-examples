import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  MetaSchema,
  PaginatedMetaSchema,
  SimulationCreateSchema,
  SimulationEventSchema,
  SimulationRunIncludesSchema,
  SimulationRunSchema,
  SimulationSchema,
  SimulationUpdateSchema,
  SimulationsRunIncludeEnumSchema,
  StatusQuerySchema,
} from '../components'

const t = initTRPC.create()

export const simulationsRouter = t.router({
  getSimulations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          notification_setting_id: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.Array(StatusQuerySchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['active'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(SimulationSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulations: t.procedure
    .input(Schema.toStandardSchemaV1(SimulationCreateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: SimulationSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: SimulationSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSimulationsSimulationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ simulation_id: Schema.String, body: SimulationUpdateSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: SimulationSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          simulation_id: Schema.String,
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          include: Schema.optionalKey(Schema.Array(SimulationsRunIncludeEnumSchema)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(SimulationRunIncludesSchema),
          meta: PaginatedMetaSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsSimulationIdRuns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: SimulationRunSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          simulation_id: Schema.String,
          simulation_run_id: Schema.String,
          include: Schema.optionalKey(Schema.Array(SimulationsRunIncludeEnumSchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: SimulationRunIncludesSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          simulation_id: Schema.String,
          simulation_run_id: Schema.String,
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(SimulationEventSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          simulation_id: Schema.String,
          simulation_run_id: Schema.String,
          simulation_event_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: SimulationEventSchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          simulation_id: Schema.String,
          simulation_run_id: Schema.String,
          simulation_event_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: SimulationEventSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
