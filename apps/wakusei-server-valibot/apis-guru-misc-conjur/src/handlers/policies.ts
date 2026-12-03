import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountNameSchema, ResourceIDSchema } from '../components'

export const postPoliciesAccountPolicyIdentifier = os
  .route({
    method: 'POST',
    path: '/policies/{account}/policy/{identifier}',
    tags: ['policies'],
    summary: 'Adds data to the existing Conjur policy.',
    description:
      'Adds data to the existing Conjur policy. Deletions are not allowed.\nAny policy objects that exist on the server but are omitted from the\npolicy file will not be deleted and any explicit deletions in the policy file will result in an error.\n\n##### Permissions required\n\n`create` privilege on the policy."\n',
    successStatus: 201,
  })
  .input(v.object({ account: AccountNameSchema, identifier: ResourceIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesAccountPolicyIdentifier = os
  .route({
    method: 'PUT',
    path: '/policies/{account}/policy/{identifier}',
    tags: ['policies'],
    summary: 'Loads or replaces a Conjur policy document.',
    description:
      'Loads or replaces a Conjur policy document.\n\n**Any policy data which already exists on the server but is not\nexplicitly specified in the new policy file will be deleted!**.\n',
    successStatus: 201,
    successDescription: 'Decsribes new data created by a successful policy load',
  })
  .input(v.object({ account: AccountNameSchema, identifier: ResourceIDSchema }))
  .output(
    v.pipe(
      v.partial(v.object({ created_roles: v.object({}), version: v.number() })),
      v.metadata({
        examples: [
          {
            created_roles: {
              'myorg:host:database/db-host': {
                api_key: '309yzpa1n5kp932waxw6d37x4hew2x8ve8w11m8xn92acfy672m929en',
                id: 'myorg:host:database/db-host',
              },
            },
            version: 1,
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesAccountPolicyIdentifier = os
  .route({
    method: 'PATCH',
    path: '/policies/{account}/policy/{identifier}',
    tags: ['policies'],
    summary: 'Modifies an existing Conjur policy.',
    description:
      'Modifies an existing Conjur policy. Data may be explicitly deleted using\nthe `!delete`, `!revoke`, and `!deny` statements. Unlike `replace` mode,\nno data is ever implicitly deleted.\n\n##### Permissions required\n',
    successStatus: 201,
  })
  .input(v.object({ account: AccountNameSchema, identifier: ResourceIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
