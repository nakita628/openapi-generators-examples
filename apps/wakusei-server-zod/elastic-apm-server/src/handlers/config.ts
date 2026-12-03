import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(
    z.object({ 'service.name': z.string(), 'service.environment': z.string().exactOptional() }),
  )
  .output(z.object({}))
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
    z.looseObject({
      CAPTURE_BODY: z
        .string()
        .meta({ examples: ['off'] })
        .exactOptional(),
      service: z.object({
        environment: z
          .string()
          .meta({ examples: ['all'] })
          .exactOptional(),
        name: z.string().meta({ examples: ['test-service'] }),
      }),
    }),
  )
  .output(
    z.looseObject({
      capture_body: z
        .enum(['off', 'errors', 'transactions', 'all'])
        .meta({
          description:
            'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
          examples: ['off'],
        })
        .exactOptional(),
      transaction_max_spans: z
        .int()
        .min(0)
        .meta({
          description: 'The maximum number of spans that are recorded per transaction.',
          examples: [500],
        })
        .exactOptional(),
      transaction_sample_rate: z
        .float32()
        .min(0)
        .max(1)
        .meta({ description: 'The agent samples transactions at this rate.', examples: [0.3] })
        .exactOptional(),
    }),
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
