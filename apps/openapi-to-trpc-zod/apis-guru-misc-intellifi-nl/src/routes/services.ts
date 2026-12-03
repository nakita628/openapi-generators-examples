import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BootCountSchema,
  ConfigRequestSchema,
  ConfigSchema,
  IdReadOnlySchema,
  NameSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  RestartRequestSchema,
  ServiceSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.boolean().default(false).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.boolean().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z.number().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        name: NameSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(ServiceSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        boot_count: BootCountSchema.exactOptional(),
        config: ConfigSchema.exactOptional(),
        config_request: ConfigRequestSchema.exactOptional(),
        name: NameSchema.exactOptional(),
        restart_request: RestartRequestSchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        url: UrlSchema.exactOptional(),
        version: VersionSchema.exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
