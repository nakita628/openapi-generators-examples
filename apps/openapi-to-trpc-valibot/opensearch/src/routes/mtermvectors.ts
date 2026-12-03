import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonFieldsSchema,
  CommonIdSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  CommonVersionTypeSchema,
  CoreMtermvectorsOperationSchema,
  CoreMtermvectorsTermVectorsResultSchema,
} from '../components'

const t = initTRPC.create()

export const mtermvectorsRouter = t.router({
  getMtermvectors: t.procedure
    .input(
      v.object({
        field_statistics: v.optional(v.boolean(), true),
        fields: v.optional(CommonFieldsSchema),
        ids: v.optional(v.array(CommonIdSchema)),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(CommonStringOrStringArraySchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(CoreMtermvectorsOperationSchema),
            v.description('Array of existing or artificial documents.'),
          ),
        ),
      }),
    )
    .output(v.object({ docs: v.array(CoreMtermvectorsTermVectorsResultSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMtermvectors: t.procedure
    .input(
      v.object({
        field_statistics: v.optional(v.boolean(), true),
        fields: v.optional(CommonFieldsSchema),
        ids: v.optional(v.array(CommonIdSchema)),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(CommonStringOrStringArraySchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(CoreMtermvectorsOperationSchema),
            v.description('Array of existing or artificial documents.'),
          ),
        ),
      }),
    )
    .output(v.object({ docs: v.array(CoreMtermvectorsTermVectorsResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
