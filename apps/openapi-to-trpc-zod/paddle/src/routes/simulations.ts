import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        notification_setting_id: z.array(z.string()).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z.array(StatusQuerySchema).default(['active']).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(SimulationSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulations: t.procedure
    .input(SimulationCreateSchema)
    .output(z.object({ data: SimulationSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationId: t.procedure
    .input(z.object({ simulation_id: z.string() }))
    .output(z.object({ data: SimulationSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSimulationsSimulationId: t.procedure
    .input(z.object({ simulation_id: z.string(), body: SimulationUpdateSchema }))
    .output(z.object({ data: SimulationSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRuns: t.procedure
    .input(
      z.object({
        simulation_id: z.string(),
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        include: z.array(SimulationsRunIncludeEnumSchema).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(SimulationRunIncludesSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsSimulationIdRuns: t.procedure
    .input(z.object({ simulation_id: z.string() }))
    .output(z.object({ data: SimulationRunSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunId: t.procedure
    .input(
      z.object({
        simulation_id: z.string(),
        simulation_run_id: z.string(),
        include: z.array(SimulationsRunIncludeEnumSchema).exactOptional(),
      }),
    )
    .output(z.object({ data: SimulationRunIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunIdEvents: t.procedure
    .input(
      z.object({
        simulation_id: z.string(),
        simulation_run_id: z.string(),
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(SimulationEventSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventId: t.procedure
    .input(
      z.object({
        simulation_id: z.string(),
        simulation_run_id: z.string(),
        simulation_event_id: z.string(),
      }),
    )
    .output(z.object({ data: SimulationEventSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplay: t.procedure
    .input(
      z.object({
        simulation_id: z.string(),
        simulation_run_id: z.string(),
        simulation_event_id: z.string(),
      }),
    )
    .output(z.object({ data: SimulationEventSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
