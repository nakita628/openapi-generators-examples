import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonStringOrStringArraySchema,
  WlmCommonQueryGroupResponseSchema,
  WlmCommonResiliencyModeSchema,
  WlmCommonResourceLimitsSchemaSchema,
} from '../components'

export const getWlmQueryGroup = os
  .route({
    method: 'GET',
    path: '/_wlm/query_group',
    description:
      'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ query_groups: z.array(WlmCommonQueryGroupResponseSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWlmQueryGroup = os
  .route({
    method: 'PUT',
    path: '/_wlm/query_group',
    description: 'Creates a new query group and sets the resource limits for the new query group.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      name: z.string(),
      resiliency_mode: WlmCommonResiliencyModeSchema,
      resource_limits: z.union([
        z.object({ memory: z.number(), cpu: z.number().exactOptional() }),
        z.object({ memory: z.number().exactOptional(), cpu: z.number() }),
      ]),
    }),
  )
  .output(WlmCommonQueryGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWlmQueryGroupName = os
  .route({
    method: 'GET',
    path: '/_wlm/query_group/{name}',
    description:
      'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ query_groups: z.array(WlmCommonQueryGroupResponseSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWlmQueryGroupName = os
  .route({
    method: 'PUT',
    path: '/_wlm/query_group/{name}',
    description: 'Updates the specified query group.',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      resiliency_mode: WlmCommonResiliencyModeSchema.exactOptional(),
      resource_limits: WlmCommonResourceLimitsSchemaSchema.exactOptional(),
    }),
  )
  .output(WlmCommonQueryGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWlmQueryGroupName = os
  .route({
    method: 'DELETE',
    path: '/_wlm/query_group/{name}',
    description: 'Deletes the specified query group.',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ acknowledged: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
