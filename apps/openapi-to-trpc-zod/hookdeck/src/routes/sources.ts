import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OperatorsSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  SourcePaginatedResultSchema,
  SourceSchema,
  VerificationConfigSchema,
} from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSources: t.procedure
    .input(
      z.object({
        id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
          .meta({ description: 'Filter by source IDs' })
          .exactOptional(),
        name: z
          .union([
            z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155),
            OperatorsSchema,
            z.array(
              z
                .string()
                .regex(/^[A-z0-9-_]+$/)
                .max(155),
            ),
          ])
          .meta({ description: 'The source name' })
          .exactOptional(),
        disabled: z
          .boolean()
          .meta({ description: 'Include disabled resources in the response' })
          .exactOptional(),
        disabled_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Date the source was disabled' })
          .exactOptional(),
        order_by: z
          .union([z.literal('created_at'), z.array(z.literal('created_at')).length(2)])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([z.enum(['asc', 'desc']), z.array(z.enum(['asc', 'desc'])).length(2)])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(SourcePaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSources: t.procedure
    .input(
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique name for the source' }),
        description: z
          .string()
          .max(500)
          .nullable()
          .meta({ description: 'Description for the source' })
          .exactOptional(),
        allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
        custom_response: SourceCustomResponseSchema.exactOptional(),
        verification: VerificationConfigSchema.exactOptional(),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSources: t.procedure
    .input(
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique name for the source' }),
        description: z
          .string()
          .max(500)
          .nullable()
          .meta({ description: 'Description for the source' })
          .exactOptional(),
        allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
        custom_response: SourceCustomResponseSchema.exactOptional(),
        verification: VerificationConfigSchema.exactOptional(),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesId: t.procedure
    .input(
      z.object({
        include: z.literal('verification.configs').exactOptional(),
        id: z.string().meta({ description: 'Source ID' }),
      }),
    )
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'Source ID' }),
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique name for the source' })
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .nullable()
          .meta({ description: 'Description for the source' })
          .exactOptional(),
        allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
        custom_response: SourceCustomResponseSchema.exactOptional(),
        verification: VerificationConfigSchema.exactOptional(),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.strictObject({ id: z.string().meta({ description: 'ID of the source' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdDisable: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdArchive: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdEnable: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdUnarchive: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
