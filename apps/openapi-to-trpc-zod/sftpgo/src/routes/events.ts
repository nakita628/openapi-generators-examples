import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventProtocolsSchema,
  FsEventActionSchema,
  FsEventSchema,
  FsEventStatusSchema,
  FsProvidersSchema,
  LogEventSchema,
  LogEventTypeSchema,
  ProviderEventActionSchema,
  ProviderEventObjectTypeSchema,
  ProviderEventSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsFs: t.procedure
    .input(
      z.object({
        start_timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        end_timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        actions: z.array(FsEventActionSchema).exactOptional(),
        username: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        ssh_cmd: z.string().exactOptional(),
        fs_provider: FsProvidersSchema.exactOptional(),
        bucket: z.string().exactOptional(),
        endpoint: z.string().exactOptional(),
        protocols: z.array(EventProtocolsSchema).exactOptional(),
        statuses: z.array(FsEventStatusSchema).exactOptional(),
        instance_ids: z.array(z.string()).exactOptional(),
        from_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        csv_export: z.boolean().default(false).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(FsEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsProvider: t.procedure
    .input(
      z.object({
        start_timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        end_timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        actions: z.array(ProviderEventActionSchema).exactOptional(),
        username: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        object_name: z.string().exactOptional(),
        object_types: z.array(ProviderEventObjectTypeSchema).exactOptional(),
        instance_ids: z.array(z.string()).exactOptional(),
        from_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        csv_export: z.boolean().default(false).exactOptional(),
        omit_object_data: z.boolean().default(false).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(ProviderEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsLogs: t.procedure
    .input(
      z.object({
        start_timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        end_timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        events: z.array(LogEventTypeSchema).exactOptional(),
        username: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        protocols: z.array(EventProtocolsSchema).exactOptional(),
        instance_ids: z.array(z.string()).exactOptional(),
        from_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        csv_export: z.boolean().default(false).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(LogEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
