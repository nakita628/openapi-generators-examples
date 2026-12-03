import { os } from '@orpc/server'
import { type } from 'arktype'
import { ActionIDsSchema, ListTemplateActionsResponseSchema } from '../components'

export const postListTemplateActions = os
  .route({
    method: 'POST',
    path: '/ListTemplateActions',
    description: 'List template post migration custom actions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type({
        'actionIDs?': type(ActionIDsSchema).and(
          type('unknown').describe(
            'Action IDs to filter template post migration custom actions by.',
          ),
        ),
      }).describe('Template post migration custom action filters.'),
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Launch configuration template ID.'),
    }),
  )
  .output(ListTemplateActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
