import { os } from '@orpc/server'
import * as v from 'valibot'
import { ActionIDsSchema, ListTemplateActionsResponseSchema } from '../components'

export const postListTemplateActions = os
  .route({
    method: 'POST',
    path: '/ListTemplateActions',
    description: 'List template post migration custom actions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              actionIDs: v.intersect([
                ActionIDsSchema,
                v.pipe(
                  v.any(),
                  v.description('Action IDs to filter template post migration custom actions by.'),
                ),
              ]),
            }),
          ),
          v.description('Template post migration custom action filters.'),
        ),
      ),
      launchConfigurationTemplateID: v.pipe(
        v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('Launch configuration template ID.'),
      ),
    }),
  )
  .output(ListTemplateActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
