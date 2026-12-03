import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ account: AccountNameSchema, identifier: ResourceIDSchema }))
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
  .input(type({ account: AccountNameSchema, identifier: ResourceIDSchema }))
  .output(type({ 'created_roles?': type({}), 'version?': 'number' }))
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
  .input(type({ account: AccountNameSchema, identifier: ResourceIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
