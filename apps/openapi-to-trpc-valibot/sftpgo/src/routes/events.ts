import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        start_timestamp: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        end_timestamp: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        actions: v.optional(v.array(FsEventActionSchema)),
        username: v.optional(v.string()),
        ip: v.optional(v.string()),
        ssh_cmd: v.optional(v.string()),
        fs_provider: v.optional(FsProvidersSchema),
        bucket: v.optional(v.string()),
        endpoint: v.optional(v.string()),
        protocols: v.optional(v.array(EventProtocolsSchema)),
        statuses: v.optional(v.array(FsEventStatusSchema)),
        instance_ids: v.optional(v.array(v.string())),
        from_id: v.optional(v.string()),
        role: v.optional(v.string()),
        csv_export: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] }))),
      }),
    )
    .output(v.array(FsEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsProvider: t.procedure
    .input(
      v.object({
        start_timestamp: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        end_timestamp: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        actions: v.optional(v.array(ProviderEventActionSchema)),
        username: v.optional(v.string()),
        ip: v.optional(v.string()),
        object_name: v.optional(v.string()),
        object_types: v.optional(v.array(ProviderEventObjectTypeSchema)),
        instance_ids: v.optional(v.array(v.string())),
        from_id: v.optional(v.string()),
        role: v.optional(v.string()),
        csv_export: v.optional(v.boolean(), false),
        omit_object_data: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] }))),
      }),
    )
    .output(v.array(ProviderEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsLogs: t.procedure
    .input(
      v.object({
        start_timestamp: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        end_timestamp: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        events: v.optional(v.array(LogEventTypeSchema)),
        username: v.optional(v.string()),
        ip: v.optional(v.string()),
        protocols: v.optional(v.array(EventProtocolsSchema)),
        instance_ids: v.optional(v.array(v.string())),
        from_id: v.optional(v.string()),
        role: v.optional(v.string()),
        csv_export: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] }))),
      }),
    )
    .output(v.array(LogEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
