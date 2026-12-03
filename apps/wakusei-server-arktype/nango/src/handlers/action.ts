import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ actionId: type('string') }))
  .output(
    type({
      'your-properties?': type('string').describe('The data returned by the action'),
    }).describe('The data returned by the action'),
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
    type({
      action_name: type('string').describe('The name of the action to trigger.'),
      'input?': type({}).describe("The necessary input for your action's 'exec' function."),
    }),
  )
  .output(
    type(
      type({ 'your-properties?': type({}).describe('The data returned by the action') }).describe(
        'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
      ),
    ).or(
      type({
        statusUrl: type('string').describe('URL to poll for the action result'),
        id: type('string').describe('Unique identifier for the asynchronous action'),
      }).describe(
        'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
