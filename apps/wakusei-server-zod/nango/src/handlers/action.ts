import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionActionId = os
  .route({
    method: 'GET',
    path: '/action/{actionId}',
    summary: 'Get action result (deprecated)',
    description:
      'Retrieves the result of an asynchronous action. See [Asynchronous action documentation](/guides/platform/functions/action-functions#trigger-asynchronously) for more details.',
    deprecated: true,
    successDescription: 'The action has completed successfully (output cannot exceed 2MB)',
  })
  .input(z.object({ actionId: z.string() }))
  .output(
    z
      .object({
        'your-properties': z
          .string()
          .meta({
            description: 'The data returned by the action',
            examples: ['The data returned by the action'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The data returned by the action' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionTrigger = os
  .route({
    method: 'POST',
    path: '/action/trigger',
    summary: 'Trigger an action (deprecated)',
    description:
      'Legacy action execution. Use POST /connections/{connectionId}/tools/{name}/calls for new synchronous callers. Existing async callers can continue using this endpoint.',
    deprecated: true,
    successDescription: 'The result of the action.',
  })
  .input(
    z.object({
      action_name: z.string().meta({ description: 'The name of the action to trigger.' }),
      input: z
        .object({})
        .meta({ description: "The necessary input for your action's 'exec' function." })
        .exactOptional(),
    }),
  )
  .output(
    z.xor([
      z
        .object({
          'your-properties': z
            .object({})
            .meta({
              description: 'The data returned by the action',
              examples: ['The data returned by the action'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
        }),
      z
        .object({
          statusUrl: z
            .string()
            .meta({
              description: 'URL to poll for the action result',
              examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'],
            }),
          id: z
            .string()
            .meta({
              description: 'Unique identifier for the asynchronous action',
              examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'],
            }),
        })
        .meta({
          description:
            'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
        }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
