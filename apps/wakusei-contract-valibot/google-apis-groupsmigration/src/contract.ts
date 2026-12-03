import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { GroupsSchema } from './components'

export const contract = {
  postGroupsV1GroupsGroupIdArchive: oc
    .route({
      method: 'POST',
      path: '/groups/v1/groups/{groupId}/archive',
      tags: ['archive'],
      description: 'Inserts a new mail into the archive of the Google group.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        groupId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GroupsSchema),
}
