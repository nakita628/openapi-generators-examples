import { os } from '@orpc/server'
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

export const getServices = os
  .route({
    method: 'GET',
    path: '/services',
    tags: ['services'],
    summary: 'Get all services',
    successDescription: 'A JSON object containing a list of services',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesId = os
  .route({
    method: 'GET',
    path: '/services/{id}',
    tags: ['services'],
    summary: 'Get service',
    successDescription: 'A JSON object containing the service',
  })
  .input(z.object({ id: z.string() }))
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesId = os
  .route({
    method: 'PUT',
    path: '/services/{id}',
    tags: ['services'],
    summary: 'Update existing service',
    successDescription: 'A JSON object containing the modified resource',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
