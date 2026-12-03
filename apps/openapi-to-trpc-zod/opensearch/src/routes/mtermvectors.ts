import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        field_statistics: z.boolean().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ids: z.array(CommonIdSchema).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMtermvectorsOperationSchema)
          .meta({ description: 'Array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMtermvectors: t.procedure
    .input(
      z.object({
        field_statistics: z.boolean().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ids: z.array(CommonIdSchema).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMtermvectorsOperationSchema)
          .meta({ description: 'Array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
