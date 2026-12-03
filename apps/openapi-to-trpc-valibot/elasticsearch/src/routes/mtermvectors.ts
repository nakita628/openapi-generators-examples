import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesRoutingSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../components'

const t = initTRPC.create()

export const mtermvectorsRouter = t.router({
  getMtermvectors: t.procedure
    .input(
      v.object({
        ids: v.optional(v.array(TypesIdSchema)),
        fields: v.optional(TypesFieldsSchema),
        field_statistics: v.optional(v.boolean(), true),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        docs: v.optional(
          v.pipe(
            v.array(GlobalMtermvectorsOperationSchema),
            v.description('An array of existing or artificial documents.'),
          ),
        ),
      }),
    )
    .output(v.object({ docs: v.array(GlobalMtermvectorsTermVectorsResultSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMtermvectors: t.procedure
    .input(
      v.object({
        ids: v.optional(v.array(TypesIdSchema)),
        fields: v.optional(TypesFieldsSchema),
        field_statistics: v.optional(v.boolean(), true),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        docs: v.optional(
          v.pipe(
            v.array(GlobalMtermvectorsOperationSchema),
            v.description('An array of existing or artificial documents.'),
          ),
        ),
      }),
    )
    .output(v.object({ docs: v.array(GlobalMtermvectorsTermVectorsResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
