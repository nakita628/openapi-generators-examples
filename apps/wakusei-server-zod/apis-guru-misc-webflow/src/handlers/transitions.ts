import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptySchema,
  PostTransitionsSchema,
  TransitionExecutionSchema,
  TransitionExecutionsSchema,
  TransitionSchema,
  TransitionsSchema,
} from '../components'

export const getTransitions = os
  .route({ method: 'GET', path: '/transitions', successDescription: '200 response' })
  .input(
    z.object({
      transitionType: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
    }),
  )
  .output(TransitionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransitions = os
  .route({ method: 'POST', path: '/transitions', successDescription: '200 response' })
  .input(PostTransitionsSchema)
  .output(TransitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransitionsTransitionId = os
  .route({ method: 'GET', path: '/transitions/{transitionId}', successDescription: '200 response' })
  .input(z.object({ transitionId: z.string() }))
  .output(TransitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransitionsTransitionId = os
  .route({
    method: 'DELETE',
    path: '/transitions/{transitionId}',
    successDescription: '200 response',
  })
  .input(z.object({ transitionId: z.string() }))
  .output(TransitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransitionsTransitionId = os
  .route({
    method: 'PATCH',
    path: '/transitions/{transitionId}',
    successDescription: '200 response',
  })
  .input(
    z.object({
      transitionId: z.string(),
      assets: z
        .looseObject({
          jsRemoteComponent: z
            .string()
            .regex(/^las:asset:[a-f0-9]{32}$/)
            .exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['jsRemoteComponent'].includes(key) ||
              z
                .string()
                .regex(/^las:asset:[a-f0-9]{32}$/)
                .safeParse(value).success,
          ),
        )
        .exactOptional(),
      description: z.string().max(4096).nullable().exactOptional(),
      environment: z.record(z.string(), z.string()).exactOptional(),
      environmentSecrets: z.array(z.string().regex(/^las:secret:[a-f0-9]{32}$/)).exactOptional(),
      inputJsonSchema: z.object({}).exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
      outputJsonSchema: z.object({}).exactOptional(),
      parameters: z
        .union([
          z.strictObject({
            cpu: z.union([z.literal(256), z.literal(512), z.literal(1024)]).exactOptional(),
            environment: z.record(z.string(), z.string()).nullable().exactOptional(),
            environmentSecrets: z
              .array(z.string().regex(/^las:secret:[a-f0-9]{32}$/))
              .nullable()
              .exactOptional(),
            imageUrl: z.string().exactOptional(),
            memory: z
              .union([
                z.literal(512),
                z.literal(1024),
                z.literal(2048),
                z.literal(4096),
                z.literal(8192),
              ])
              .exactOptional(),
            secretId: z
              .string()
              .regex(/^las:secret:[a-f0-9]{32}$/)
              .nullable()
              .exactOptional(),
          }),
          z.strictObject({
            assets: z
              .looseObject({
                jsRemoteComponent: z
                  .string()
                  .regex(/^las:asset:[a-f0-9]{32}$/)
                  .exactOptional(),
              })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    ['jsRemoteComponent'].includes(key) ||
                    z
                      .string()
                      .regex(/^las:asset:[a-f0-9]{32}$/)
                      .safeParse(value).success,
                ),
              )
              .exactOptional(),
          }),
        ])
        .exactOptional(),
    }),
  )
  .output(TransitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransitionsTransitionIdExecutions = os
  .route({
    method: 'GET',
    path: '/transitions/{transitionId}/executions',
    successDescription: '200 response',
  })
  .input(
    z.object({
      transitionId: z.string(),
      nextToken: z.string().exactOptional(),
      order: z.string().exactOptional(),
      executionId: z.string().exactOptional(),
      status: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
      sortBy: z.string().exactOptional(),
    }),
  )
  .output(TransitionExecutionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransitionsTransitionIdExecutions = os
  .route({
    method: 'POST',
    path: '/transitions/{transitionId}/executions',
    successDescription: '200 response',
  })
  .input(z.object({ transitionId: z.string() }))
  .output(TransitionExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransitionsTransitionIdExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/transitions/{transitionId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(z.object({ transitionId: z.string(), executionId: z.string() }))
  .output(TransitionExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransitionsTransitionIdExecutionsExecutionId = os
  .route({
    method: 'PATCH',
    path: '/transitions/{transitionId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(
    z.object({
      transitionId: z.string(),
      executionId: z.string(),
      error: z.strictObject({ message: z.string().max(4096) }).exactOptional(),
      output: z.object({}).exactOptional(),
      startTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable()
        .exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .output(TransitionExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransitionsTransitionIdExecutionsExecutionIdHeartbeats = os
  .route({
    method: 'POST',
    path: '/transitions/{transitionId}/executions/{executionId}/heartbeats',
    successStatus: 204,
    successDescription: '204 response',
  })
  .input(z.object({ transitionId: z.string(), executionId: z.string() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
