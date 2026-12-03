import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountSchema,
  ApplicationPropertySchema,
  GPGAccountKeySchema,
  PaginatedGpgUserKeysSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedSshUserKeysSchema,
  PipelineVariableSchema,
  SshAccountKeySchema,
} from '../components'

export const getUsersSelectedUser = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}',
    tags: ['Users'],
    summary: 'Get a user',
    description:
      "Gets the public information associated with a user account.\n\nIf the user's profile is private, `location`, `website` and\n`created_on` elements are omitted.\n\nNote that the user object returned by this operation is changing significantly, due to privacy changes.\nSee the [announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-changes-gdpr/#changes-to-bitbucket-user-objects) for details.",
    successDescription: 'The user object',
  })
  .input(type({ selected_user: type('string') }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserGpgKeys = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/gpg-keys',
    tags: ['GPG'],
    summary: 'List GPG keys',
    description:
      "Returns a paginated list of the user's GPG public keys.\nThe `key` and `subkeys` fields can also be requested from the endpoint.\nSee [Partial Responses](/cloud/bitbucket/rest/intro/#partial-response) for more details.",
    successDescription: 'A list of the GPG keys associated with the account.',
  })
  .input(type({ selected_user: type('string') }))
  .output(PaginatedGpgUserKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersSelectedUserGpgKeys = os
  .route({
    method: 'POST',
    path: '/users/{selected_user}/gpg-keys',
    tags: ['GPG'],
    summary: 'Add a new GPG key',
    description:
      'Adds a new GPG public key to the specified user account and returns the resulting key.\n\nExample:\n\n```\n$ curl -X POST -H "Content-Type: application/json" -d\n\'{"key": "<insert GPG Key>"}\'\nhttps://api.bitbucket.org/2.0/users/{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}/gpg-keys\n```',
    successStatus: 201,
    successDescription: 'The newly created GPG key.',
  })
  .input(type({ selected_user: type('string') }))
  .output(GPGAccountKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserGpgKeysFingerprint = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/gpg-keys/{fingerprint}',
    tags: ['GPG'],
    summary: 'Get a GPG key',
    description:
      'Returns a specific GPG public key belonging to a user.\nThe `key` and `subkeys` fields can also be requested from the endpoint.\nSee [Partial Responses](/cloud/bitbucket/rest/intro/#partial-response) for more details.',
    successDescription: 'The specific GPG key matching the user and fingerprint.',
  })
  .input(type({ fingerprint: type('string'), selected_user: type('string') }))
  .output(GPGAccountKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersSelectedUserGpgKeysFingerprint = os
  .route({
    method: 'DELETE',
    path: '/users/{selected_user}/gpg-keys/{fingerprint}',
    tags: ['GPG'],
    summary: 'Delete a GPG key',
    description: "Deletes a specific GPG public key from a user's account.",
    successStatus: 204,
    successDescription: 'The key has been deleted',
  })
  .input(type({ fingerprint: type('string'), selected_user: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserPipelinesConfigVariables = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/pipelines_config/variables',
    tags: ['Pipelines'],
    summary: 'List variables for a user',
    description:
      'Find user level variables.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successDescription: 'The found user level variables.',
  })
  .input(type({ selected_user: type('string') }))
  .output(PaginatedPipelineVariablesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersSelectedUserPipelinesConfigVariables = os
  .route({
    method: 'POST',
    path: '/users/{selected_user}/pipelines_config/variables',
    tags: ['Pipelines'],
    summary: 'Create a variable for a user',
    description:
      'Create a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successStatus: 201,
    successDescription: 'The created variable.',
  })
  .input(type({ selected_user: type('string') }))
  .output(PipelineVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserPipelinesConfigVariablesVariableUuid = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/pipelines_config/variables/{variable_uuid}',
    tags: ['Pipelines'],
    summary: 'Get a variable for a user',
    description:
      'Retrieve a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successDescription: 'The variable.',
  })
  .input(type({ selected_user: type('string'), variable_uuid: type('string') }))
  .output(PipelineVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersSelectedUserPipelinesConfigVariablesVariableUuid = os
  .route({
    method: 'PUT',
    path: '/users/{selected_user}/pipelines_config/variables/{variable_uuid}',
    tags: ['Pipelines'],
    summary: 'Update a variable for a user',
    description:
      'Update a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successDescription: 'The variable was updated.',
  })
  .input(type({ selected_user: type('string'), variable_uuid: type('string') }))
  .output(PipelineVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersSelectedUserPipelinesConfigVariablesVariableUuid = os
  .route({
    method: 'DELETE',
    path: '/users/{selected_user}/pipelines_config/variables/{variable_uuid}',
    tags: ['Pipelines'],
    summary: 'Delete a variable for a user',
    description:
      'Delete an account level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The variable was deleted',
  })
  .input(type({ selected_user: type('string'), variable_uuid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserPropertiesAppKeyPropertyName = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/properties/{app_key}/{property_name}',
    tags: ['properties'],
    summary: 'Get a user application property',
    description:
      'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nRetrieve an [application property](/cloud/bitbucket/application-properties/) value stored against a user.\n',
    deprecated: true,
    successDescription: 'The value of the property.',
  })
  .input(
    type({ selected_user: type('string'), app_key: type('string'), property_name: type('string') }),
  )
  .output(ApplicationPropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersSelectedUserPropertiesAppKeyPropertyName = os
  .route({
    method: 'PUT',
    path: '/users/{selected_user}/properties/{app_key}/{property_name}',
    tags: ['properties'],
    summary: 'Update a user application property',
    description:
      'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nUpdate an [application property](/cloud/bitbucket/application-properties/) value stored against a user.\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'An empty response.',
  })
  .input(
    type({
      selected_user: type('string'),
      app_key: type('string'),
      property_name: type('string'),
      '_attributes?': type("'public' | 'read_only'").array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersSelectedUserPropertiesAppKeyPropertyName = os
  .route({
    method: 'DELETE',
    path: '/users/{selected_user}/properties/{app_key}/{property_name}',
    tags: ['properties'],
    summary: 'Delete a user application property',
    description:
      'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nDelete an [application property](/cloud/bitbucket/application-properties/) value stored against a user.\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'An empty response.',
  })
  .input(
    type({ selected_user: type('string'), app_key: type('string'), property_name: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserSshKeys = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/ssh-keys',
    tags: ['SSH'],
    summary: 'List SSH keys',
    description: "Returns a paginated list of the user's SSH public keys.",
    successDescription: 'A list of the SSH keys associated with the account.',
  })
  .input(type({ selected_user: type('string') }))
  .output(PaginatedSshUserKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersSelectedUserSshKeys = os
  .route({
    method: 'POST',
    path: '/users/{selected_user}/ssh-keys',
    tags: ['SSH'],
    summary: 'Add a new SSH key',
    description:
      'Adds a new SSH public key to the specified user account and returns the resulting key.\n\nExample:\n\n```\n$ curl -X POST -H "Content-Type: application/json" -d \'{"key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY user@myhost"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys\n```',
    successStatus: 201,
    successDescription: 'The newly created SSH key.',
  })
  .input(type({ selected_user: type('string'), 'expires_on?': type('string') }))
  .output(SshAccountKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserSshKeysKeyId = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/ssh-keys/{key_id}',
    tags: ['SSH'],
    summary: 'Get a SSH key',
    description: 'Returns a specific SSH public key belonging to a user.',
    successDescription: 'The specific SSH key matching the user and UUID',
  })
  .input(type({ key_id: type('string'), selected_user: type('string') }))
  .output(SshAccountKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersSelectedUserSshKeysKeyId = os
  .route({
    method: 'PUT',
    path: '/users/{selected_user}/ssh-keys/{key_id}',
    tags: ['SSH'],
    summary: 'Update a SSH key',
    description:
      'Updates a specific SSH public key on a user\'s account\n\nNote: Only the \'comment\' field can be updated using this API. To modify the key or comment values, you must delete and add the key again.\n\nExample:\n\n```\n$ curl -X PUT -H "Content-Type: application/json" -d \'{"label": "Work key"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/{b15b6026-9c02-4626-b4ad-b905f99f763a}\n```',
    successDescription: 'The newly updated SSH key.',
  })
  .input(type({ key_id: type('string'), selected_user: type('string') }))
  .output(SshAccountKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersSelectedUserSshKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/users/{selected_user}/ssh-keys/{key_id}',
    tags: ['SSH'],
    summary: 'Delete a SSH key',
    description: "Deletes a specific SSH public key from a user's account.",
    successStatus: 204,
    successDescription: 'The key has been deleted',
  })
  .input(type({ key_id: type('string'), selected_user: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
