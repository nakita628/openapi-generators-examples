import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        page_size: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          250n,
        ),
        page_token: v.optional(v.string()),
        namespace: v.optional(v.string()),
        object: v.optional(v.string()),
        relation: v.optional(v.string()),
        subject_id: v.optional(v.string()),
        'subject_set.namespace': v.optional(v.string()),
        'subject_set.object': v.optional(v.string()),
        'subject_set.relation': v.optional(v.string()),
      }),
    )
    .output(RelationshipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesBatchCheck: t.procedure
    .input(
      v.partial(
        v.object({
          'max-depth': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          tuples: v.array(RelationshipSchema),
        }),
      ),
    )
    .output(BatchCheckPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesCheck: t.procedure
    .input(
      v.partial(
        v.object({
          namespace: v.string(),
          object: v.string(),
          relation: v.string(),
          subject_id: v.string(),
          'subject_set.namespace': v.string(),
          'subject_set.object': v.string(),
          'subject_set.relation': v.string(),
          'max-depth': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    )
    .output(CheckPermissionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesCheck: t.procedure
    .input(
      v.partial(
        v.object({
          'max-depth': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          namespace: v.pipe(v.string(), v.description('Namespace to query')),
          object: v.pipe(v.string(), v.description('Object to query')),
          relation: v.pipe(v.string(), v.description('Relation to query')),
          subject_id: v.pipe(
            v.string(),
            v.description('SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.'),
          ),
          subject_set: SubjectSetSchema,
        }),
      ),
    )
    .output(CheckPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesCheckOpenapi: t.procedure
    .input(
      v.partial(
        v.object({
          namespace: v.string(),
          object: v.string(),
          relation: v.string(),
          subject_id: v.string(),
          'subject_set.namespace': v.string(),
          'subject_set.object': v.string(),
          'subject_set.relation': v.string(),
          'max-depth': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    )
    .output(CheckPermissionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesCheckOpenapi: t.procedure
    .input(
      v.partial(
        v.object({
          'max-depth': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          namespace: v.pipe(v.string(), v.description('Namespace to query')),
          object: v.pipe(v.string(), v.description('Object to query')),
          relation: v.pipe(v.string(), v.description('Relation to query')),
          subject_id: v.pipe(
            v.string(),
            v.description('SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.'),
          ),
          subject_set: SubjectSetSchema,
        }),
      ),
    )
    .output(CheckPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesExpand: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        object: v.string(),
        relation: v.string(),
        'max-depth': v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ExpandedPermissionTreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
