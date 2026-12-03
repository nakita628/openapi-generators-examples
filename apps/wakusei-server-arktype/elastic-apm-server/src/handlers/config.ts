import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ 'service.name': type('string'), 'service.environment?': type('string') }))
  .output(type({}))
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
    type({
      'CAPTURE_BODY?': 'string',
      service: type({ 'environment?': 'string', name: 'string' }),
      '+': 'delete',
    }),
  )
  .output(
    type({
      'capture_body?': type("'off' | 'errors' | 'transactions' | 'all'").describe(
        'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
      ),
      'transaction_max_spans?': type('number.integer >= 0').describe(
        'The maximum number of spans that are recorded per transaction.',
      ),
      'transaction_sample_rate?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(0)
        .atMost(1)
        .describe('The agent samples transactions at this rate.'),
      '+': 'delete',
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
