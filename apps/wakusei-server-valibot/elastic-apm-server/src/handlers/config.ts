import { os } from '@orpc/server'
import * as v from 'valibot'

export const getConfigV1Agents = os
  .route({
    method: 'GET',
    path: '/config/v1/agents',
    tags: ['agent config'],
    summary: 'Get agent configuration changes',
    description:
      'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
    successDescription: 'A successful response.',
  })
  .input(v.object({ 'service.name': v.string(), 'service.environment': v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfigV1Agents = os
  .route({
    method: 'POST',
    path: '/config/v1/agents',
    tags: ['agent config'],
    summary: 'Get agent configuration changes',
    description:
      'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.looseObject({
      CAPTURE_BODY: v.optional(v.pipe(v.string(), v.metadata({ examples: ['off'] }))),
      service: v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['all'] }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['test-service'] })),
      }),
    }),
  )
  .output(
    v.partial(
      v.looseObject({
        capture_body: v.pipe(
          v.picklist(['off', 'errors', 'transactions', 'all']),
          v.description(
            'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
          ),
          v.metadata({ examples: ['off'] }),
        ),
        transaction_max_spans: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The maximum number of spans that are recorded per transaction.'),
          v.metadata({ examples: [500] }),
        ),
        transaction_sample_rate: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(1),
          ),
          v.description('The agent samples transactions at this rate.'),
          v.metadata({ examples: [0.3] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigV1RumAgents = os
  .route({
    method: 'GET',
    path: '/config/v1/rum/agents',
    tags: ['agent config'],
    summary: 'Get RUM agent configuration changes',
    description:
      'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
    successDescription: 'Successful response.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
