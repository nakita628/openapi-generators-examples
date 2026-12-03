import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        pretty: v.optional(v.boolean()),
        explain: v.optional(v.string()),
        metrics: v.optional(v.boolean()),
        instrument: v.optional(v.boolean()),
        body: PartialQuerySchemaSchema,
      }),
    )
    .output(v.intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Config: t.procedure
    .input(v.partial(v.object({ pretty: v.boolean() })))
    .output(_200SingleResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataPath: t.procedure
    .input(
      v.object({
        path: v.string(),
        input: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.metadata({ examples: [{ input: { example: { flag: true } } }] }),
          ),
        ),
        pretty: v.optional(v.boolean()),
        provenance: v.optional(v.boolean()),
        explain: v.optional(v.string()),
        metrics: v.optional(v.boolean()),
        instrument: v.optional(v.boolean()),
      }),
    )
    .output(
      v.intersect([
        _200ResultSchema,
        _200ProvenanceSchema,
        _200MetricsSchema,
        _200ExplanationsSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DataPath: t.procedure
    .input(v.object({ path: v.string(), body: DataSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataPath: t.procedure
    .input(
      v.object({
        path: v.string(),
        pretty: v.optional(v.boolean()),
        provenance: v.optional(v.boolean()),
        explain: v.optional(v.string()),
        metrics: v.optional(v.boolean()),
        instrument: v.optional(v.boolean()),
      }),
    )
    .output(
      v.intersect([
        _200ResultSchema,
        _200ProvenanceSchema,
        _200MetricsSchema,
        _200ExplanationsSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DataPath: t.procedure.input(v.object({ path: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1DataPath: t.procedure
    .input(v.object({ path: v.string(), body: PatchesSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Policies: t.procedure
    .input(v.partial(v.object({ pretty: v.boolean() })))
    .output(_200ResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PoliciesId: t.procedure
    .input(v.object({ id: v.string(), pretty: v.optional(v.boolean()) }))
    .output(_200ResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PoliciesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        pretty: v.optional(v.boolean()),
        metrics: v.optional(v.boolean()),
      }),
    )
    .output(_200ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PoliciesId: t.procedure
    .input(v.object({ id: v.string(), pretty: v.optional(v.boolean()) }))
    .output(
      v.intersect([
        _200ResultSchema,
        _200ProvenanceSchema,
        _200MetricsSchema,
        _200ExplanationsSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Query: t.procedure
    .input(
      v.object({
        q: v.string(),
        pretty: v.optional(v.boolean()),
        explain: v.optional(v.string()),
        metrics: v.optional(v.boolean()),
      }),
    )
    .output(v.intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Query: t.procedure
    .input(v.partial(v.object({ pretty: v.boolean(), explain: v.string(), metrics: v.boolean() })))
    .output(v.intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
