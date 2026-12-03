import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchCheckPermissionResultSchema,
  CheckPermissionResultSchema,
  ExpandedPermissionTreeSchema,
  RelationshipSchema,
  RelationshipsSchema,
  SubjectSetSchema,
} from '../components'

const t = initTRPC.create()

export const relationTuplesRouter = t.router({
  getRelationTuples: t.procedure
    .input(
      z.object({
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        object: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        subject_id: z.string().exactOptional(),
        'subject_set.namespace': z.string().exactOptional(),
        'subject_set.object': z.string().exactOptional(),
        'subject_set.relation': z.string().exactOptional(),
      }),
    )
    .output(RelationshipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesBatchCheck: t.procedure
    .input(
      z.object({
        'max-depth': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        tuples: z.array(RelationshipSchema).exactOptional(),
      }),
    )
    .output(BatchCheckPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesCheck: t.procedure
    .input(
      z.object({
        namespace: z.string().exactOptional(),
        object: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        subject_id: z.string().exactOptional(),
        'subject_set.namespace': z.string().exactOptional(),
        'subject_set.object': z.string().exactOptional(),
        'subject_set.relation': z.string().exactOptional(),
        'max-depth': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(CheckPermissionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesCheck: t.procedure
    .input(
      z.object({
        'max-depth': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        namespace: z.string().meta({ description: 'Namespace to query' }).exactOptional(),
        object: z.string().meta({ description: 'Object to query' }).exactOptional(),
        relation: z.string().meta({ description: 'Relation to query' }).exactOptional(),
        subject_id: z
          .string()
          .meta({
            description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
          })
          .exactOptional(),
        subject_set: SubjectSetSchema.exactOptional(),
      }),
    )
    .output(CheckPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesCheckOpenapi: t.procedure
    .input(
      z.object({
        namespace: z.string().exactOptional(),
        object: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        subject_id: z.string().exactOptional(),
        'subject_set.namespace': z.string().exactOptional(),
        'subject_set.object': z.string().exactOptional(),
        'subject_set.relation': z.string().exactOptional(),
        'max-depth': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(CheckPermissionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesCheckOpenapi: t.procedure
    .input(
      z.object({
        'max-depth': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        namespace: z.string().meta({ description: 'Namespace to query' }).exactOptional(),
        object: z.string().meta({ description: 'Object to query' }).exactOptional(),
        relation: z.string().meta({ description: 'Relation to query' }).exactOptional(),
        subject_id: z
          .string()
          .meta({
            description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
          })
          .exactOptional(),
        subject_set: SubjectSetSchema.exactOptional(),
      }),
    )
    .output(CheckPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesExpand: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        object: z.string(),
        relation: z.string(),
        'max-depth': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(ExpandedPermissionTreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
