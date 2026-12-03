import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupsSchema } from '../components'

export const postGroupsV1GroupsGroupIdArchive = os
  .route({
    method: 'POST',
    path: '/groups/v1/groups/{groupId}/archive',
    tags: ['archive'],
    description: 'Inserts a new mail into the archive of the Google group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
