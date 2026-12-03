import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        notification_setting_id: v.optional(v.array(v.string())),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(v.array(StatusQuerySchema), ['active']),
      }),
    )
    .output(v.object({ data: v.array(SimulationSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulations: t.procedure
    .input(SimulationCreateSchema)
    .output(v.object({ data: SimulationSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationId: t.procedure
    .input(v.object({ simulation_id: v.string() }))
    .output(v.object({ data: SimulationSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSimulationsSimulationId: t.procedure
    .input(v.object({ simulation_id: v.string(), body: SimulationUpdateSchema }))
    .output(v.object({ data: SimulationSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRuns: t.procedure
    .input(
      v.object({
        simulation_id: v.string(),
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        include: v.optional(v.array(SimulationsRunIncludeEnumSchema)),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    )
    .output(v.object({ data: v.array(SimulationRunIncludesSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsSimulationIdRuns: t.procedure
    .input(v.object({ simulation_id: v.string() }))
    .output(v.object({ data: SimulationRunSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunId: t.procedure
    .input(
      v.object({
        simulation_id: v.string(),
        simulation_run_id: v.string(),
        include: v.optional(v.array(SimulationsRunIncludeEnumSchema)),
      }),
    )
    .output(v.object({ data: SimulationRunIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunIdEvents: t.procedure
    .input(
      v.object({
        simulation_id: v.string(),
        simulation_run_id: v.string(),
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    )
    .output(v.object({ data: v.array(SimulationEventSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventId: t.procedure
    .input(
      v.object({
        simulation_id: v.string(),
        simulation_run_id: v.string(),
        simulation_event_id: v.string(),
      }),
    )
    .output(v.object({ data: SimulationEventSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplay: t.procedure
    .input(
      v.object({
        simulation_id: v.string(),
        simulation_run_id: v.string(),
        simulation_event_id: v.string(),
      }),
    )
    .output(v.object({ data: SimulationEventSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
