import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'transitionType?': type('string'),
      'nextToken?': type('string'),
      'maxResults?': type('string'),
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
  .input(type({ transitionId: type('string') }))
  .output(TransitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransitionsTransitionId = os
  .route({
    method: 'DELETE',
    path: '/transitions/{transitionId}',
    successDescription: '200 response',
  })
  .input(type({ transitionId: type('string') }))
  .output(TransitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransitionsTransitionId = os
  .route({
    method: 'PATCH',
    path: '/transitions/{transitionId}',
    successDescription: '200 response',
  })
  .input(
    type({
      transitionId: type('string'),
      'assets?': type({
        'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/),
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['jsRemoteComponent'].includes(key) ||
            type('string')
              .and(/^las:asset:[a-f0-9]{32}$/)
              .allows(value),
        ),
      ),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'environment?': type({ '[string]': 'string' }),
      'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
      'inputJsonSchema?': type({}),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'outputJsonSchema?': type({}),
      'parameters?': type(
        type({
          'cpu?': '256 | 512 | 1024',
          'environment?': type(type({ '[string]': 'string' })).or('null'),
          'environmentSecrets?': type(
            type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
          ).or('null'),
          'imageUrl?': 'string',
          'memory?': '512 | 1024 | 2048 | 4096 | 8192',
          'secretId?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).or('null'),
          '+': 'reject',
        }),
      ).or(
        type({
          'assets?': type({
            'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/),
          }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['jsRemoteComponent'].includes(key) ||
                type('string')
                  .and(/^las:asset:[a-f0-9]{32}$/)
                  .allows(value),
            ),
          ),
          '+': 'reject',
        }),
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
    type({
      transitionId: type('string'),
      'nextToken?': type('string'),
      'order?': type('string'),
      'executionId?': type('string'),
      'status?': type('string'),
      'maxResults?': type('string'),
      'sortBy?': type('string'),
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
  .input(type({ transitionId: type('string') }))
  .output(TransitionExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransitionsTransitionIdExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/transitions/{transitionId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(type({ transitionId: type('string'), executionId: type('string') }))
  .output(TransitionExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransitionsTransitionIdExecutionsExecutionId = os
  .route({
    method: 'PATCH',
    path: '/transitions/{transitionId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(
    type({
      transitionId: type('string'),
      executionId: type('string'),
      'error?': type({
        message: type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        '+': 'reject',
      }),
      'output?': type({}),
      'startTime?': type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      'status?': type('string'),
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
  .input(type({ transitionId: type('string'), executionId: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
