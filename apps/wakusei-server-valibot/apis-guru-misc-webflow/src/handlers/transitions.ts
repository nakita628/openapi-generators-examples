import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      transitionType: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(v.string()),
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
  .input(v.object({ transitionId: v.string() }))
  .output(TransitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransitionsTransitionId = os
  .route({
    method: 'DELETE',
    path: '/transitions/{transitionId}',
    successDescription: '200 response',
  })
  .input(v.object({ transitionId: v.string() }))
  .output(TransitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransitionsTransitionId = os
  .route({
    method: 'PATCH',
    path: '/transitions/{transitionId}',
    successDescription: '200 response',
  })
  .input(
    v.object({
      transitionId: v.string(),
      assets: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['jsRemoteComponent'].includes(key) ||
                v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value).success,
            ),
          ),
        ),
      ),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      environment: v.optional(v.record(v.string(), v.string())),
      environmentSecrets: v.optional(
        v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
      ),
      inputJsonSchema: v.optional(v.object({})),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      outputJsonSchema: v.optional(v.object({})),
      parameters: v.optional(
        v.union([
          v.partial(
            v.strictObject({
              cpu: v.union([v.literal(256), v.literal(512), v.literal(1024)]),
              environment: v.nullable(v.record(v.string(), v.string())),
              environmentSecrets: v.nullable(
                v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
              ),
              imageUrl: v.string(),
              memory: v.union([
                v.literal(512),
                v.literal(1024),
                v.literal(2048),
                v.literal(4096),
                v.literal(8192),
              ]),
              secretId: v.nullable(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
            }),
          ),
          v.partial(
            v.strictObject({
              assets: v.pipe(
                v.partial(
                  v.looseObject({
                    jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
                  }),
                ),
                v.check((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      ['jsRemoteComponent'].includes(key) ||
                      v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value)
                        .success,
                  ),
                ),
              ),
            }),
          ),
        ]),
      ),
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
    v.object({
      transitionId: v.string(),
      nextToken: v.optional(v.string()),
      order: v.optional(v.string()),
      executionId: v.optional(v.string()),
      status: v.optional(v.string()),
      maxResults: v.optional(v.string()),
      sortBy: v.optional(v.string()),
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
  .input(v.object({ transitionId: v.string() }))
  .output(TransitionExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransitionsTransitionIdExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/transitions/{transitionId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(v.object({ transitionId: v.string(), executionId: v.string() }))
  .output(TransitionExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransitionsTransitionIdExecutionsExecutionId = os
  .route({
    method: 'PATCH',
    path: '/transitions/{transitionId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(
    v.object({
      transitionId: v.string(),
      executionId: v.string(),
      error: v.optional(v.strictObject({ message: v.pipe(v.string(), v.maxCodePoints(4096)) })),
      output: v.optional(v.object({})),
      startTime: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            ),
          ),
        ),
      ),
      status: v.optional(v.string()),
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
  .input(v.object({ transitionId: v.string(), executionId: v.string() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
