import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountSchema,
  ApplicationPropertySchema,
  PaginatedPipelineVariablesSchema,
  PaginatedSshUserKeysSchema,
  PipelineVariableSchema,
  SearchResultPageSchema,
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
  .input(v.object({ selected_user: v.string() }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserPipelinesConfigVariables = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/pipelines_config/variables/',
    tags: ['Pipelines'],
    summary: 'List variables for a user',
    description:
      'Find user level variables.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successDescription: 'The found user level variables.',
  })
  .input(v.object({ selected_user: v.string() }))
  .output(PaginatedPipelineVariablesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersSelectedUserPipelinesConfigVariables = os
  .route({
    method: 'POST',
    path: '/users/{selected_user}/pipelines_config/variables/',
    tags: ['Pipelines'],
    summary: 'Create a variable for a user',
    description:
      'Create a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successStatus: 201,
    successDescription: 'The created variable.',
  })
  .input(v.object({ selected_user: v.string() }))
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
  .input(v.object({ selected_user: v.string(), variable_uuid: v.string() }))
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
  .input(v.object({ selected_user: v.string(), variable_uuid: v.string() }))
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
  .input(v.object({ selected_user: v.string(), variable_uuid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserPropertiesAppKeyPropertyName = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/properties/{app_key}/{property_name}',
    tags: ['properties'],
    summary: 'Get a user application property',
    description:
      'Retrieve an [application property](/cloud/bitbucket/application-properties/) value stored against a user.',
    successDescription: 'The value of the property.',
  })
  .input(v.object({ selected_user: v.string(), app_key: v.string(), property_name: v.string() }))
  .output(ApplicationPropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersSelectedUserPropertiesAppKeyPropertyName = os
  .route({
    method: 'PUT',
    path: '/users/{selected_user}/properties/{app_key}/{property_name}',
    tags: ['properties'],
    summary: 'Update a user application property',
    description:
      'Update an [application property](/cloud/bitbucket/application-properties/) value stored against a user.',
    successStatus: 204,
    successDescription: 'An empty response.',
  })
  .input(
    v.object({
      selected_user: v.string(),
      app_key: v.string(),
      property_name: v.string(),
      _attributes: v.optional(v.array(v.picklist(['public', 'read_only']))),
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
      'Delete an [application property](/cloud/bitbucket/application-properties/) value stored against a user.',
    successStatus: 204,
    successDescription: 'An empty response.',
  })
  .input(v.object({ selected_user: v.string(), app_key: v.string(), property_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserSearchCode = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/search/code',
    tags: ['Search'],
    summary: "Search for code in a user's repositories",
    description:
      'Search for code in the repositories of the specified user.\n\nSearching across all repositories:\n\n```\ncurl \'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/search/code?search_query=foo\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 2,\n      "content_matches": [\n        {\n          "lines": [\n            {\n              "line": 2,\n              "segments": []\n            },\n            {\n              "line": 3,\n              "segments": [\n                {\n                  "text": "def "\n                },\n                {\n                  "text": "foo",\n                  "match": true\n                },\n                {\n                  "text": "():"\n                }\n              ]\n            },\n            {\n              "line": 4,\n              "segments": [\n                {\n                  "text": "    print(\\"snek\\")"\n                }\n              ]\n            },\n            {\n              "line": 5,\n              "segments": []\n            }\n          ]\n        }\n      ],\n      "path_matches": [\n        {\n          "text": "src/"\n        },\n        {\n          "text": "foo",\n          "match": true\n        },\n        {\n          "text": ".py"\n        }\n      ],\n      "file": {\n        "path": "src/foo.py",\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        }\n      }\n    }\n  ]\n}\n```\n\nNote that searches can match in the file\'s text (`content_matches`),\nthe path (`path_matches`), or both as in the example above.\n\nYou can use the same syntax for the search query as in the UI, e.g.\nto only search within a specific repository:\n\n```\ncurl \'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/search/code?search_query=foo+repo:demo\'\n# results from the "demo" repository\n```\n\nSimilar to other APIs, you can request more fields using a\n`fields` query parameter. E.g. to get some more information about\nthe repository of matched files (the `%2B` is a URL-encoded `+`):\n\n```\ncurl \'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/search/code\'\\\n     \'?search_query=foo&fields=%2Bvalues.file.commit.repository\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 1,\n      "content_matches": [...],\n      "path_matches": [...],\n      "file": {\n        "commit": {\n          "type": "commit",\n          "hash": "ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b",\n          "links": {\n            "self": {\n              "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/commit/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            },\n            "html": {\n              "href": "https://bitbucket.org/my-workspace/demo/commits/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            }\n          },\n          "repository": {\n            "name": "demo",\n            "type": "repository",\n            "full_name": "my-workspace/demo",\n            "links": {\n              "self": {\n                "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo"\n              },\n              "html": {\n                "href": "https://bitbucket.org/my-workspace/demo"\n              },\n              "avatar": {\n                "href": "https://bytebucket.org/ravatar/%7B850e1749-781a-4115-9316-df39d0600e7a%7D?ts=default"\n              }\n            },\n            "uuid": "{850e1749-781a-4115-9316-df39d0600e7a}"\n          }\n        },\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        },\n        "path": "src/foo.py"\n      }\n    }\n  ]\n}\n```\n\nTry `fields=%2Bvalues.*.*.*.*` to get an idea what\'s possible.\n',
    successDescription: 'Successful search',
  })
  .input(
    v.object({
      selected_user: v.string(),
      search_query: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pagelen: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(SearchResultPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserSshKeys = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/ssh-keys',
    tags: ['Ssh'],
    summary: 'List SSH keys',
    description:
      'Returns a paginated list of the user\'s SSH public keys.\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys\n{\n    "page": 1,\n    "pagelen": 10,\n    "size": 1,\n    "values": [\n        {\n            "comment": "user@myhost",\n            "created_on": "2018-03-14T13:17:05.196003+00:00",\n            "key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY",\n            "label": "",\n            "last_used": "2018-03-20T13:18:05.196003+00:00",\n            "links": {\n                "self": {\n                    "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a"\n                }\n            },\n            "owner": {\n                "display_name": "Mark Adams",\n                "links": {\n                    "avatar": {\n                        "href": "https://bitbucket.org/account/markadams-atl/avatar/32/"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/markadams-atl/"\n                    },\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}"\n                    }\n                },\n                "type": "user",\n                "username": "markadams-atl",\n                "nickname": "markadams-atl",\n                "uuid": "{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}"\n            },\n            "type": "ssh_key",\n            "uuid": "{b15b6026-9c02-4626-b4ad-b905f99f763a}"\n        }\n    ]\n}\n```',
    successDescription: 'A list of the SSH keys associated with the account.',
  })
  .input(v.object({ selected_user: v.string() }))
  .output(PaginatedSshUserKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersSelectedUserSshKeys = os
  .route({
    method: 'POST',
    path: '/users/{selected_user}/ssh-keys',
    tags: ['Ssh'],
    summary: 'Add a new SSH key',
    description:
      'Adds a new SSH public key to the specified user account and returns the resulting key.\n\nExample:\n```\n$ curl -X POST -H "Content-Type: application/json" -d \'{"key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY user@myhost"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys\n\n{\n    "comment": "user@myhost",\n    "created_on": "2018-03-14T13:17:05.196003+00:00",\n    "key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY",\n    "label": "",\n    "last_used": "2018-03-20T13:18:05.196003+00:00",\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a"\n        }\n    },\n    "owner": {\n        "display_name": "Mark Adams",\n        "links": {\n            "avatar": {\n                "href": "https://bitbucket.org/account/markadams-atl/avatar/32/"\n            },\n            "html": {\n                "href": "https://bitbucket.org/markadams-atl/"\n            },\n            "self": {\n                "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}"\n            }\n        },\n        "type": "user",\n        "username": "markadams-atl",\n        "nickname": "markadams-atl",\n        "uuid": "{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}"\n    },\n    "type": "ssh_key",\n    "uuid": "{b15b6026-9c02-4626-b4ad-b905f99f763a}"\n}\n```',
    successStatus: 201,
    successDescription: 'The newly created SSH key.',
  })
  .input(v.object({ selected_user: v.string() }))
  .output(SshAccountKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSelectedUserSshKeysKeyId = os
  .route({
    method: 'GET',
    path: '/users/{selected_user}/ssh-keys/{key_id}',
    tags: ['Ssh'],
    summary: 'Get a SSH key',
    description:
      'Returns a specific SSH public key belonging to a user.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/{fbe4bbab-f6f7-4dde-956b-5c58323c54b3}\n\n{\n    "comment": "user@myhost",\n    "created_on": "2018-03-14T13:17:05.196003+00:00",\n    "key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY",\n    "label": "",\n    "last_used": "2018-03-20T13:18:05.196003+00:00",\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a"\n        }\n    },\n    "owner": {\n        "display_name": "Mark Adams",\n        "links": {\n            "avatar": {\n                "href": "https://bitbucket.org/account/markadams-atl/avatar/32/"\n            },\n            "html": {\n                "href": "https://bitbucket.org/markadams-atl/"\n            },\n            "self": {\n                "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}"\n            }\n        },\n        "type": "user",\n        "username": "markadams-atl",\n        "nickname": "markadams-atl",\n        "uuid": "{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}"\n    },\n    "type": "ssh_key",\n    "uuid": "{b15b6026-9c02-4626-b4ad-b905f99f763a}"\n}\n```',
    successDescription: 'The specific SSH key matching the user and UUID',
  })
  .input(v.object({ key_id: v.string(), selected_user: v.string() }))
  .output(SshAccountKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersSelectedUserSshKeysKeyId = os
  .route({
    method: 'PUT',
    path: '/users/{selected_user}/ssh-keys/{key_id}',
    tags: ['Ssh'],
    summary: 'Update a SSH key',
    description:
      'Updates a specific SSH public key on a user\'s account\n\nNote: Only the \'comment\' field can be updated using this API. To modify the key or comment values, you must delete and add the key again.\n\nExample:\n```\n$ curl -X PUT -H "Content-Type: application/json" -d \'{"label": "Work key"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/{b15b6026-9c02-4626-b4ad-b905f99f763a}\n\n{\n    "comment": "",\n    "created_on": "2018-03-14T13:17:05.196003+00:00",\n    "key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY",\n    "label": "Work key",\n    "last_used": "2018-03-20T13:18:05.196003+00:00",\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a"\n        }\n    },\n    "owner": {\n        "display_name": "Mark Adams",\n        "links": {\n            "avatar": {\n                "href": "https://bitbucket.org/account/markadams-atl/avatar/32/"\n            },\n            "html": {\n                "href": "https://bitbucket.org/markadams-atl/"\n            },\n            "self": {\n                "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}"\n            }\n        },\n        "type": "user",\n        "username": "markadams-atl",\n        "nickname": "markadams-atl",\n        "uuid": "{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}"\n    },\n    "type": "ssh_key",\n    "uuid": "{b15b6026-9c02-4626-b4ad-b905f99f763a}"\n}\n```',
    successDescription: 'The newly updated SSH key.',
  })
  .input(v.object({ key_id: v.string(), selected_user: v.string() }))
  .output(SshAccountKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersSelectedUserSshKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/users/{selected_user}/ssh-keys/{key_id}',
    tags: ['Ssh'],
    summary: 'Delete a SSH key',
    description:
      "Deletes a specific SSH public key from a user's account\n\nExample:\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/{b15b6026-9c02-4626-b4ad-b905f99f763a}\n```",
    successStatus: 204,
    successDescription: 'The key has been deleted',
  })
  .input(v.object({ key_id: v.string(), selected_user: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
