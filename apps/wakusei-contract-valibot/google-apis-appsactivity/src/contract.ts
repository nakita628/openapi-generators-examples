import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ListActivitiesResponseSchema } from './components'

export const contract = {
  getActivities: oc
    .route({
      method: 'GET',
      path: '/activities',
      tags: ['activities'],
      description:
        'Returns a list of activities visible to the current logged in user. Visible activities are determined by the visibility settings of the object that was acted on, e.g. Drive files a user can see. An activity is a record of past events. Multiple events may be merged if they are similar. A request is scoped to activities from a given Google service using the source parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        'drive.ancestorId': v.optional(v.string()),
        'drive.fileId': v.optional(v.string()),
        groupingStrategy: v.optional(v.picklist(['driveUi', 'none'])),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        source: v.optional(v.string()),
        userId: v.optional(v.string()),
      }),
    )
    .output(ListActivitiesResponseSchema),
}
