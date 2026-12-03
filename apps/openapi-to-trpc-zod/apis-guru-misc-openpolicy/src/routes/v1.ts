import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataSchemaSchema,
  PartialQuerySchemaSchema,
  PatchesSchemaSchema,
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
  _200SingleResultSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Compile: t.procedure
    .input(
      z.object({
        pretty: z.boolean().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.boolean().exactOptional(),
        instrument: z.boolean().exactOptional(),
        body: PartialQuerySchemaSchema,
      }),
    )
    .output(
      z.intersection(z.intersection(_200ResultSchema, _200MetricsSchema), _200ExplanationsSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Config: t.procedure
    .input(z.object({ pretty: z.boolean().exactOptional() }))
    .output(_200SingleResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataPath: t.procedure
    .input(
      z.object({
        path: z.string(),
        input: z
          .record(z.string(), z.any())
          .meta({ examples: [{ input: { example: { flag: true } } }] })
          .exactOptional(),
        pretty: z.boolean().exactOptional(),
        provenance: z.boolean().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.boolean().exactOptional(),
        instrument: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(z.intersection(_200ResultSchema, _200ProvenanceSchema), _200MetricsSchema),
        _200ExplanationsSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DataPath: t.procedure
    .input(z.object({ path: z.string(), body: DataSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataPath: t.procedure
    .input(
      z.object({
        path: z.string(),
        pretty: z.boolean().exactOptional(),
        provenance: z.boolean().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.boolean().exactOptional(),
        instrument: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(z.intersection(_200ResultSchema, _200ProvenanceSchema), _200MetricsSchema),
        _200ExplanationsSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DataPath: t.procedure.input(z.object({ path: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1DataPath: t.procedure
    .input(z.object({ path: z.string(), body: PatchesSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Policies: t.procedure
    .input(z.object({ pretty: z.boolean().exactOptional() }))
    .output(_200ResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PoliciesId: t.procedure
    .input(z.object({ id: z.string(), pretty: z.boolean().exactOptional() }))
    .output(_200ResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PoliciesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        pretty: z.boolean().exactOptional(),
        metrics: z.boolean().exactOptional(),
      }),
    )
    .output(_200ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PoliciesId: t.procedure
    .input(z.object({ id: z.string(), pretty: z.boolean().exactOptional() }))
    .output(
      z.intersection(
        z.intersection(z.intersection(_200ResultSchema, _200ProvenanceSchema), _200MetricsSchema),
        _200ExplanationsSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Query: t.procedure
    .input(
      z.object({
        q: z.string(),
        pretty: z.boolean().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(z.intersection(_200ResultSchema, _200MetricsSchema), _200ExplanationsSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Query: t.procedure
    .input(
      z.object({
        pretty: z.boolean().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(z.intersection(_200ResultSchema, _200MetricsSchema), _200ExplanationsSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
