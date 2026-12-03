import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BranchingModelSettingsSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedProjectDeployKeysSchema,
  PaginatedProjectsSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  PaginatedWorkspaceMembershipsSchema,
  PaginatedWorkspacesSchema,
  PipelineVariableSchema,
  ProjectBranchingModelSchema,
  ProjectDeployKeySchema,
  ProjectSchema,
  SearchResultPageSchema,
  UserSchema,
  WebhookSubscriptionSchema,
  WorkspaceMembershipSchema,
  WorkspaceSchema,
} from '../components'

export const getWorkspaces = os
  .route({
    method: 'GET',
    path: '/workspaces',
    tags: ['Workspaces'],
    summary: 'List workspaces for user',
    description:
      'Returns a list of workspaces accessible by the authenticated user.\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/workspaces\n\n{\n  "pagelen": 10,\n  "page": 1,\n  "size": 1,\n  "values": [\n    {\n        "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n        "links": {\n            "owners": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1/members?q=permission%3D%22owner%22"\n            },\n            "self": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1"\n            },\n            "repositories": {\n                "href": "https://api.bitbucket.org/2.0/repositories/bbworkspace1"\n            },\n            "snippets": {\n                "href": "https://api.bitbucket.org/2.0/snippets/bbworkspace1"\n            },\n            "html": {\n                "href": "https://bitbucket.org/bbworkspace1/"\n            },\n            "avatar": {\n                "href": "https://bitbucket.org/workspaces/bbworkspace1/avatar/?ts=1543465801"\n            },\n            "members": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1/members"\n            },\n            "projects": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1/projects"\n            }\n        },\n        "created_on": "2018-11-14T19:15:05.058566+00:00",\n        "type": "workspace",\n        "slug": "bbworkspace1",\n        "is_private": true,\n        "name": "Atlassian Bitbucket"\n    }\n  ]\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nworkspace or permission by adding the following query string parameters:\n\n* `q=slug="bbworkspace1"` or `q=is_private=true`\n* `sort=created_on`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**',
    successDescription: 'The list of workspaces accessible by the authenticated user.',
  })
  .input(
    v.object({
      role: v.optional(v.picklist(['owner', 'collaborator', 'member'])),
      q: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .output(PaginatedWorkspacesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspace = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}',
    tags: ['Workspaces'],
    summary: 'Get a workspace',
    description: 'Returns the requested workspace.',
    successDescription: 'The workspace.',
  })
  .input(v.object({ workspace: v.string() }))
  .output(WorkspaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceHooks = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/hooks',
    tags: ['Workspaces', 'Webhooks'],
    summary: 'List webhooks for a workspace',
    description: 'Returns a paginated list of webhooks installed on this workspace.',
    successDescription: 'The paginated list of installed webhooks.',
  })
  .input(v.object({ workspace: v.string() }))
  .output(PaginatedWebhookSubscriptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceHooks = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspace}/hooks',
    tags: ['Workspaces', 'Webhooks'],
    summary: 'Create a webhook for a workspace',
    description:
      'Creates a new webhook on the specified workspace.\n\nWorkspace webhooks are fired for events from all repositories contained\nby that workspace.\n\nExample:\n\n```\n$ curl -X POST -u credentials -H \'Content-Type: application/json\'\n  https://api.bitbucket.org/2.0/workspaces/my-workspace/hooks\n  -d \'\n    {\n      "description": "Webhook Description",\n      "url": "https://example.com/",\n      "active": true,\n      "events": [\n        "repo:push",\n        "issue:created",\n        "issue:updated"\n      ]\n    }\'\n```\n\nThis call requires the webhook scope, as well as any scope\nthat applies to the events that the webhook subscribes to. In the\nexample above that means: `webhook`, `repository` and `issue`.\n\nThe `url` must properly resolve and cannot be an internal, non-routed address.\n\nOnly workspace owners can install webhooks on workspaces.',
    successStatus: 201,
    successDescription: 'If the webhook was registered successfully.',
  })
  .input(v.object({ workspace: v.string() }))
  .output(WebhookSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceHooksUid = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/hooks/{uid}',
    tags: ['Workspaces', 'Webhooks'],
    summary: 'Get a webhook for a workspace',
    description: 'Returns the webhook with the specified id installed on the given\nworkspace.',
    successDescription: 'The webhook subscription object.',
  })
  .input(v.object({ uid: v.string(), workspace: v.string() }))
  .output(WebhookSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceHooksUid = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspace}/hooks/{uid}',
    tags: ['Workspaces', 'Webhooks'],
    summary: 'Update a webhook for a workspace',
    description:
      'Updates the specified webhook subscription.\n\nThe following properties can be mutated:\n\n* `description`\n* `url`\n* `active`\n* `events`',
    successDescription: 'The webhook subscription object.',
  })
  .input(v.object({ uid: v.string(), workspace: v.string() }))
  .output(WebhookSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceHooksUid = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspace}/hooks/{uid}',
    tags: ['Workspaces', 'Webhooks'],
    summary: 'Delete a webhook for a workspace',
    description: 'Deletes the specified webhook subscription from the given workspace.',
    successStatus: 204,
    successDescription: 'When the webhook was deleted successfully',
  })
  .input(v.object({ uid: v.string(), workspace: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceMembers = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/members',
    tags: ['Workspaces'],
    summary: 'List users in a workspace',
    description: 'Returns all members of the requested workspace.',
    successDescription: 'The list of users that are part of a workspace.',
  })
  .input(v.object({ workspace: v.string() }))
  .output(PaginatedWorkspaceMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceMembersMember = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/members/{member}',
    tags: ['Workspaces'],
    summary: 'Get user membership for a workspace',
    description:
      'Returns the workspace membership, which includes\na `User` object for the member and a `Workspace` object\nfor the requested workspace.',
    successDescription: 'The user that is part of a workspace.',
  })
  .input(v.object({ member: v.string(), workspace: v.string() }))
  .output(WorkspaceMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspacePermissions = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/permissions',
    tags: ['Workspaces'],
    summary: 'List user permissions in a workspace',
    description:
      'Returns the list of members in a workspace\nand their permission levels.\nPermission can be:\n* `owner`\n* `collaborator`\n* `member`\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**\n\nExample:\n\n```\n$ curl -X https://api.bitbucket.org/2.0/workspaces/bbworkspace1/permissions\n\n{\n    "pagelen": 10,\n    "values": [\n        {\n            "permission": "owner",\n            "type": "workspace_membership",\n            "user": {\n                "type": "user",\n                "uuid": "{470c176d-3574-44ea-bb41-89e8638bcca4}",\n                "display_name": "Erik van Zijst",\n            },\n            "workspace": {\n                "type": "workspace",\n                "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n                "slug": "bbworkspace1",\n                "name": "Atlassian Bitbucket",\n            }\n        },\n        {\n            "permission": "member",\n            "type": "workspace_membership",\n            "user": {\n                "type": "user",\n                "nickname": "seanaty",\n                "display_name": "Sean Conaty",\n                "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n            },\n            "workspace": {\n                "type": "workspace",\n                "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n                "slug": "bbworkspace1",\n                "name": "Atlassian Bitbucket",\n            }\n        }\n    ],\n    "page": 1,\n    "size": 2\n}\n```\n\nResults may be further [filtered](/cloud/bitbucket/rest/intro/#filtering) by\npermission by adding the following query string parameters:\n\n* `q=permission="owner"`',
    successDescription:
      'The list of users that are part of a workspace, along with their permission.',
  })
  .input(v.object({ workspace: v.string(), q: v.optional(v.string()) }))
  .output(PaginatedWorkspaceMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspacePermissionsRepositories = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/permissions/repositories',
    tags: ['Workspaces'],
    summary: 'List all repository permissions for a workspace',
    description:
      'Returns an object for each repository permission for all of a\nworkspace\'s repositories.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the team may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/permissions/repositories\n\n{\n  "pagelen": 10,\n  "values": [\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Erik van Zijst",\n        "uuid": "{d301aafa-d676-4ee0-88be-962be7417567}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "admin"\n    },\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Sean Conaty",\n        "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "write"\n    },\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Jeff Zeng",\n        "uuid": "{47f92a9a-c3a3-4d0b-bc4e-782a969c5c72}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "whee",\n        "full_name": "atlassian_tutorial/whee",\n        "uuid": "{30ba25e9-51ff-4555-8dd0-fc7ee2fa0895}"\n      },\n      "permission": "admin"\n    }\n  ],\n  "page": 1,\n  "size": 3\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby repository, user, or permission by adding the following query string\nparameters:\n\n* `q=repository.name="geordi"` or `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
    successDescription: "List of workspace's repository permissions.",
  })
  .input(
    v.object({ workspace: v.string(), q: v.optional(v.string()), sort: v.optional(v.string()) }),
  )
  .output(PaginatedRepositoryPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspacePermissionsRepositoriesRepoSlug = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/permissions/repositories/{repo_slug}',
    tags: ['Workspaces'],
    summary: 'List a repository permissions for a workspace',
    description:
      'Returns an object for the repository permission of each user in the\nrequested repository.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the repository may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/permissions/repositories/geordi\n\n{\n  "pagelen": 10,\n  "values": [\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Erik van Zijst",\n        "uuid": "{d301aafa-d676-4ee0-88be-962be7417567}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "admin"\n    },\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Sean Conaty",\n        "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "write"\n    }\n  ],\n  "page": 1,\n  "size": 2\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby user, or permission by adding the following query string parameters:\n\n* `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
    successDescription: 'The repository permission for all users in this repository.',
  })
  .input(
    v.object({
      repo_slug: v.string(),
      workspace: v.string(),
      q: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .output(PaginatedRepositoryPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfiguration = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/pipelines-config/identity/oidc/.well-known/openid-configuration',
    tags: ['Pipelines'],
    summary: 'Get OpenID configuration for OIDC in Pipelines',
    description:
      'This is part of OpenID Connect for Pipelines, see https://support.atlassian.com/bitbucket-cloud/docs/integrate-pipelines-with-resource-servers-using-oidc/',
    successDescription: 'The OpenID configuration',
  })
  .input(v.object({ workspace: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJson = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/pipelines-config/identity/oidc/keys.json',
    tags: ['Pipelines'],
    summary: 'Get keys for OIDC in Pipelines',
    description:
      'This is part of OpenID Connect for Pipelines, see https://support.atlassian.com/bitbucket-cloud/docs/integrate-pipelines-with-resource-servers-using-oidc/',
    successDescription: 'The keys in JSON web key format',
  })
  .input(v.object({ workspace: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspacePipelinesConfigVariables = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/pipelines-config/variables',
    tags: ['Pipelines'],
    summary: 'List variables for a workspace',
    description: 'Find workspace level variables.',
    successDescription: 'The found workspace level variables.',
  })
  .input(v.object({ workspace: v.string() }))
  .output(PaginatedPipelineVariablesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspacePipelinesConfigVariables = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspace}/pipelines-config/variables',
    tags: ['Pipelines'],
    summary: 'Create a variable for a workspace',
    description: 'Create a workspace level variable.',
    successStatus: 201,
    successDescription: 'The created variable.',
  })
  .input(v.object({ workspace: v.string() }))
  .output(PipelineVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspacePipelinesConfigVariablesVariableUuid = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/pipelines-config/variables/{variable_uuid}',
    tags: ['Pipelines'],
    summary: 'Get variable for a workspace',
    description: 'Retrieve a workspace level variable.',
    successDescription: 'The variable.',
  })
  .input(v.object({ workspace: v.string(), variable_uuid: v.string() }))
  .output(PipelineVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspacePipelinesConfigVariablesVariableUuid = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspace}/pipelines-config/variables/{variable_uuid}',
    tags: ['Pipelines'],
    summary: 'Update variable for a workspace',
    description: 'Update a workspace level variable.',
    successDescription: 'The variable was updated.',
  })
  .input(v.object({ workspace: v.string(), variable_uuid: v.string() }))
  .output(PipelineVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuid = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspace}/pipelines-config/variables/{variable_uuid}',
    tags: ['Pipelines'],
    summary: 'Delete a variable for a workspace',
    description: 'Delete a workspace level variable.',
    successStatus: 204,
    successDescription: 'The variable was deleted',
  })
  .input(v.object({ workspace: v.string(), variable_uuid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceProjects = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/projects',
    tags: ['Workspaces'],
    summary: 'List projects in a workspace',
    description: 'Returns the list of projects in this workspace.',
    successDescription: 'The list of projects in this workspace.',
  })
  .input(v.object({ workspace: v.string() }))
  .output(PaginatedProjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceProjects = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspace}/projects',
    tags: ['Projects'],
    summary: 'Create a project in a workspace',
    description:
      'Creates a new project.\n\nNote that the avatar has to be embedded as either a data-url\nor a URL to an external image as shown in the examples below:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "data:image/gif;base64,R0lGODlhEAAQAMQAAORHHOVSKudfOulrSOp3WOyDZu6QdvCchPGolfO0o/..."\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/teams/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```\n\nor even:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "http://i.imgur.com/72tRx4w.gif"\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/teams/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```',
    successStatus: 201,
    successDescription: 'A new project has been created.',
  })
  .input(v.object({ workspace: v.string() }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceProjectsProjectKey = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/projects/{project_key}',
    tags: ['Projects', 'Workspaces'],
    summary: 'Get a project for a workspace',
    description: 'Returns the requested project.',
    successDescription: 'The project that is part of a workspace.',
  })
  .input(v.object({ project_key: v.string(), workspace: v.string() }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceProjectsProjectKey = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspace}/projects/{project_key}',
    tags: ['Projects'],
    summary: 'Update a project for a workspace',
    description:
      'Since this endpoint can be used to both update and to create a\nproject, the request body depends on the intent.\n\n#### Creation\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The `key` should not be specified in the body of request\n(since it is already present in the URL). The `name` is required,\neverything else is optional.\n\n#### Update\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The key is not required in the body (since it is already in\nthe URL). The key may be specified in the body, if the intent is\nto change the key itself. In such a scenario, the location of the\nproject is changed and is returned in the `Location` header of the\nresponse.',
    successDescription: 'The existing project is has been updated.',
  })
  .input(v.object({ project_key: v.string(), workspace: v.string() }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceProjectsProjectKey = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspace}/projects/{project_key}',
    tags: ['Projects'],
    summary: 'Delete a project for a workspace',
    description:
      'Deletes this project. This is an irreversible operation.\n\nYou cannot delete a project that still contains repositories.\nTo delete the project, [delete](/cloud/bitbucket/rest/api-group-repositories/#api-repositories-workspace-repo-slug-delete)\nor transfer the repositories first.\n\nExample:\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/bbworkspace1/PROJ\n```',
    successStatus: 204,
    successDescription: 'Successful deletion.',
  })
  .input(v.object({ project_key: v.string(), workspace: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceProjectsProjectKeyBranchingModel = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/projects/{project_key}/branching-model',
    tags: ['Branching model'],
    summary: 'Get the branching model for a project',
    description:
      'Return the branching model set at the project level. This view is\nread-only. The branching model settings can be changed using the\n[settings](#api-workspaces-workspace-projects-project-key-branching-model-settings-get)\nAPI.\n\nThe returned object:\n\n1. Always has a `development` property. `development.name` is\n   the user-specified branch that can be inherited by an individual repository\'s\n   branching model.\n2. Might have a `production` property. `production` will not\n   be present when `production` is disabled.\n   `production.name` is the user-specified branch that can be\n   inherited by an individual repository\'s branching model.\n3. Always has a `branch_types` array which contains all enabled branch\n   types.\n\nExample body:\n\n```\n{\n  "development": {\n    "name": "master",\n    "use_mainbranch": true\n  },\n  "production": {\n    "name": "production",\n    "use_mainbranch": false\n  },\n  "branch_types": [\n    {\n      "kind": "release",\n      "prefix": "release/"\n    },\n    {\n      "kind": "hotfix",\n      "prefix": "hotfix/"\n    },\n    {\n      "kind": "feature",\n      "prefix": "feature/"\n    },\n    {\n      "kind": "bugfix",\n      "prefix": "bugfix/"\n    }\n  ],\n  "type": "project_branching_model",\n  "links": {\n    "self": {\n      "href": "https://api.bitbucket.org/.../branching-model"\n    }\n  }\n}\n```',
    successDescription: 'The branching model object',
  })
  .input(v.object({ project_key: v.string(), workspace: v.string() }))
  .output(ProjectBranchingModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/projects/{project_key}/branching-model/settings',
    tags: ['Branching model'],
    summary: 'Get the branching model config for a project',
    description:
      'Return the branching model configuration for a project. The returned\nobject:\n\n1. Always has a `development` property for the development branch.\n2. Always a `production` property for the production branch. The\n   production branch can be disabled.\n3. The `branch_types` contains all the branch types.\n\n\nThis is the raw configuration for the branching model. A client\nwishing to see the branching model with its actual current branches may find the\n[active model API](#api-workspaces-workspace-projects-project-key-branching-model-get)\nmore useful.\n\nExample body:\n\n```\n{\n  "development": {\n    "name": null,\n    "use_mainbranch": true\n  },\n  "production": {\n    "name": "production",\n    "use_mainbranch": false,\n    "enabled": false\n  },\n  "branch_types": [\n    {\n      "kind": "release",\n      "enabled": true,\n      "prefix": "release/"\n    },\n    {\n      "kind": "hotfix",\n      "enabled": true,\n      "prefix": "hotfix/"\n    },\n    {\n      "kind": "feature",\n      "enabled": true,\n      "prefix": "feature/"\n    },\n    {\n      "kind": "bugfix",\n      "enabled": false,\n      "prefix": "bugfix/"\n    }\n  ],\n  "type": "branching_model_settings",\n  "links": {\n    "self": {\n      "href": "https://api.bitbucket.org/.../branching-model/settings"\n    }\n  }\n}\n```',
    successDescription: 'The branching model configuration',
  })
  .input(v.object({ project_key: v.string(), workspace: v.string() }))
  .output(BranchingModelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspace}/projects/{project_key}/branching-model/settings',
    tags: ['Branching model'],
    summary: 'Update the branching model config for a project',
    description:
      'Update the branching model configuration for a project.\n\nThe `development` branch can be configured to a specific branch or to\ntrack the main branch. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`development` property will leave the development branch unchanged.\n\nThe `production` branch can be a specific branch, the main\nbranch or disabled. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. The `enabled` property can be used to enable (`true`)\nor disable (`false`) it. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`production` property will leave the production branch unchanged.\n\nThe `branch_types` property contains the branch types to be updated.\nOnly the branch types passed will be updated. All updates will be\nrejected if it would leave the branching model in an invalid state.\nFor branch types this means that:\n\n1. The prefixes for all enabled branch types are valid. For example,\n   it is not possible to use \'*\' inside a Git prefix.\n2. A prefix of an enabled branch type must not be a prefix of another\n   enabled branch type. This is to ensure that a branch can be easily\n   classified by its prefix unambiguously.\n\nIt is possible to store an invalid prefix if that branch type would be\nleft disabled. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. Each branch type must\nhave a `kind` property to identify it.\n\nExample Body:\n\n```\n    {\n      "development": {\n        "use_mainbranch": true\n      },\n      "production": {\n        "enabled": true,\n        "use_mainbranch": false,\n        "name": "production"\n      },\n      "branch_types": [\n        {\n          "kind": "bugfix",\n          "enabled": true,\n          "prefix": "bugfix/"\n        },\n        {\n          "kind": "feature",\n          "enabled": true,\n          "prefix": "feature/"\n        },\n        {\n          "kind": "hotfix",\n          "prefix": "hotfix/"\n        },\n        {\n          "kind": "release",\n          "enabled": false,\n        }\n      ]\n    }\n```',
    successDescription: 'The updated branching model configuration',
  })
  .input(v.object({ project_key: v.string(), workspace: v.string() }))
  .output(BranchingModelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewers = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/projects/{project_key}/default-reviewers',
    tags: ['Projects'],
    summary: 'List the default reviewers in a project',
    description:
      'Return a list of all default reviewers for a project. This is a list of users that will be added as default\nreviewers to pull requests for any repository within the project.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../projects/.../default-reviewers | jq .\n{\n    "pagelen": 10,\n    "values": [\n        {\n            "user": {\n                "display_name": "Davis Lee",\n                "uuid": "{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}"\n            },\n            "reviewer_type": "project",\n            "type": "default_reviewer"\n        },\n        {\n            "user": {\n                "display_name": "Jorge Rodriguez",\n                "uuid": "{1aa43376-260d-4a0b-9660-f62672b9655d}"\n            },\n            "reviewer_type": "project",\n            "type": "default_reviewer"\n        }\n    ],\n    "page": 1,\n    "size": 2\n}\n```',
    successDescription: 'The list of project default reviewers',
  })
  .input(v.object({ project_key: v.string(), workspace: v.string() }))
  .output(PaginatedDefaultReviewerAndTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/projects/{project_key}/default-reviewers/{selected_user}',
    tags: ['Projects'],
    summary: 'Get a default reviewer',
    description:
      'Returns the specified default reviewer.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n{\n    "display_name": "Davis Lee",\n    "type": "user",\n    "uuid": "{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}"\n}\n```',
    successDescription: 'The specified user that is a default reviewer',
  })
  .input(v.object({ project_key: v.string(), selected_user: v.string(), workspace: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspace}/projects/{project_key}/default-reviewers/{selected_user}',
    tags: ['Projects'],
    summary: 'Add the specific user as a default reviewer for the project',
    description:
      "Adds the specified user to the project's list of default reviewers. The method is\nidempotent. Accepts an optional body containing the `uuid` of the user to be added.\n\nExample:\n```\n$ curl -XPUT https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n-d { 'uuid': '{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}' }\n\nHTTP/1.1 204\n```",
    successStatus: 204,
    successDescription: 'The specified user was added as a project default reviewer',
  })
  .input(v.object({ project_key: v.string(), selected_user: v.string(), workspace: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspace}/projects/{project_key}/default-reviewers/{selected_user}',
    tags: ['Projects'],
    summary: "Remove the specific user from the project's default reviewers",
    description:
      'Removes a default reviewer from the project.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n\nHTTP/1.1 204\n```',
    successStatus: 204,
    successDescription: 'The specified user was removed from the list of project default reviewers',
  })
  .input(v.object({ project_key: v.string(), selected_user: v.string(), workspace: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceProjectsProjectKeyDeployKeys = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/projects/{project_key}/deploy-keys',
    tags: ['Deployments'],
    summary: 'List project deploy keys',
    description:
      'Returns all deploy keys belonging to a project.\n\nExample:\n```\n$ curl -H "Authorization <auth header>" \\\nhttps://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys\n\nOutput:\n{\n    "pagelen":10,\n    "values":[\n        {\n            "comment":"thakseth@C02W454JHTD8",\n            "last_used":null,\n            "links":{\n                "self":{\n                    "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234"\n                }\n            },\n            "label":"test",\n            "project":{\n                "links":{\n                    "self":{\n                        "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT"\n                    }\n                },\n                "type":"project",\n                "name":"cooperative standard",\n                "key":"TEST_PROJECT",\n                "uuid":"{3b3e510b-7f2b-414d-a2b7-76c4e405c1c0}"\n            },\n            "created_on":"2021-07-28T21:20:19.491721+00:00",\n            "key":"ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDX5yfMOEw6HG9jKTYTisbmDTJ4MCUTSVGr5e4OWvY3UuI2A6F8SdzQqa2f5BABA/4g5Sk5awJrYHlNu3EzV1V2I44tR3A4fnZAG71ZKyDPi1wvdO7UYmFgxV/Vd18H9QZFFjICGDM7W0PT2mI0kON/jN3qNWi+GiB/xgaeQKSqynysdysDp8lnnI/8Sh3ikURP9UP83ShRCpAXszOUNaa+UUlcYQYBDLIGowsg51c4PCkC3DNhAMxppkNRKoSOWwyl+oRVXHSDylkiJSBHW3HH4Q6WHieD54kGrjbhWBKdnnxKX7QAAZBDseY+t01N36m6/ljvXSUEcBWtHxBYye0r",\n            "type":"project_deploy_key",\n            "id":1234\n        }\n    ],\n    "page":1,\n    "size":1\n}\n```',
    successDescription: 'Deploy keys matching the project',
  })
  .input(v.object({ project_key: v.string(), workspace: v.string() }))
  .output(PaginatedProjectDeployKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceProjectsProjectKeyDeployKeys = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspace}/projects/{project_key}/deploy-keys',
    tags: ['Deployments'],
    summary: 'Create a project deploy key',
    description:
      'Create a new deploy key in a project.\n\nExample:\n```\n$ curl -XPOST \\\n-H "Authorization <auth header>" \\\n-H "Content-type: application/json" \\\nhttps://api.bitbucket.org/2.0/workspaces/jzeng/projects/JZ/deploy-keys/ -d \\\n\'{\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5 mleu@C02W454JHTD8",\n    "label": "mydeploykey"\n}\'\n\nOutput:\n{\n    "comment": "mleu@C02W454JHTD8",\n    "last_used": null,\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/workspaces/testadfsa/projects/ASDF/deploy-keys/5/"\n        }\n    },\n    "label": "myprojectkey",\n    "project": {\n        ...\n    },\n    "created_on": "2021-08-10T05:28:00.570859+00:00",\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5",\n    "type": "project_deploy_key",\n    "id": 5\n}\n```',
    successDescription: 'The project deploy key that was created',
  })
  .input(v.object({ project_key: v.string(), workspace: v.string() }))
  .output(ProjectDeployKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/projects/{project_key}/deploy-keys/{key_id}',
    tags: ['Deployments'],
    summary: 'Get a project deploy key',
    description:
      'Returns the deploy key belonging to a specific key ID.\n\nExample:\n```\n$ curl -H "Authorization <auth header>" \\\nhttps://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234\n\nOutput:\n{\n    "pagelen":10,\n    "values":[\n        {\n            "comment":"thakseth@C02W454JHTD8",\n            "last_used":null,\n            "links":{\n                "self":{\n                    "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234"\n                }\n            },\n            "label":"test",\n            "project":{\n                "links":{\n                    "self":{\n                        "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT"\n                    }\n                },\n                "type":"project",\n                "name":"cooperative standard",\n                "key":"TEST_PROJECT",\n                "uuid":"{3b3e510b-7f2b-414d-a2b7-76c4e405c1c0}"\n            },\n            "created_on":"2021-07-28T21:20:19.491721+00:00",\n            "key":"ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDX5yfMOEw6HG9jKTYTisbmDTJ4MCUTSVGr5e4OWvY3UuI2A6F8SdzQqa2f5BABA/4g5Sk5awJrYHlNu3EzV1V2I44tR3A4fnZAG71ZKyDPi1wvdO7UYmFgxV/Vd18H9QZFFjICGDM7W0PT2mI0kON/jN3qNWi+GiB/xgaeQKSqynysdysDp8lnnI/8Sh3ikURP9UP83ShRCpAXszOUNaa+UUlcYQYBDLIGowsg51c4PCkC3DNhAMxppkNRKoSOWwyl+oRVXHSDylkiJSBHW3HH4Q6WHieD54kGrjbhWBKdnnxKX7QAAZBDseY+t01N36m6/ljvXSUEcBWtHxBYye0r",\n            "type":"project_deploy_key",\n            "id":1234\n        }\n    ],\n}\n```',
    successDescription: 'Project deploy key matching the key ID',
  })
  .input(v.object({ key_id: v.string(), project_key: v.string(), workspace: v.string() }))
  .output(ProjectDeployKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspace}/projects/{project_key}/deploy-keys/{key_id}',
    tags: ['Deployments'],
    summary: 'Delete a deploy key from a project',
    description:
      'This deletes a deploy key from a project.\n\nExample:\n```\n$ curl -XDELETE \\\n-H "Authorization <auth header>" \\\nhttps://api.bitbucket.org/2.0/workspaces/jzeng/projects/JZ/deploy-keys/1234\n```',
    successStatus: 204,
    successDescription: 'The project deploy key has been deleted',
  })
  .input(v.object({ key_id: v.string(), project_key: v.string(), workspace: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceSearchCode = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace}/search/code',
    tags: ['Search'],
    summary: 'Search for code in a workspace',
    description:
      'Search for code in the repositories of the specified workspace.\n\nSearching across all repositories:\n\n```\ncurl \'https://api.bitbucket.org/2.0/workspaces/workspace_slug_or_uuid/search/code?search_query=foo\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 2,\n      "content_matches": [\n        {\n          "lines": [\n            {\n              "line": 2,\n              "segments": []\n            },\n            {\n              "line": 3,\n              "segments": [\n                {\n                  "text": "def "\n                },\n                {\n                  "text": "foo",\n                  "match": true\n                },\n                {\n                  "text": "():"\n                }\n              ]\n            },\n            {\n              "line": 4,\n              "segments": [\n                {\n                  "text": "    print(\\"snek\\")"\n                }\n              ]\n            },\n            {\n              "line": 5,\n              "segments": []\n            }\n          ]\n        }\n      ],\n      "path_matches": [\n        {\n          "text": "src/"\n        },\n        {\n          "text": "foo",\n          "match": true\n        },\n        {\n          "text": ".py"\n        }\n      ],\n      "file": {\n        "path": "src/foo.py",\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        }\n      }\n    }\n  ]\n}\n```\n\nNote that searches can match in the file\'s text (`content_matches`),\nthe path (`path_matches`), or both as in the example above.\n\nYou can use the same syntax for the search query as in the UI, e.g.\nto only search within a specific repository:\n\n```\ncurl \'https://api.bitbucket.org/2.0/workspaces/my-workspace/search/code?search_query=foo+repo:demo\'\n# results from the "demo" repository\n```\n\nSimilar to other APIs, you can request more fields using a\n`fields` query parameter. E.g. to get some more information about\nthe repository of matched files (the `%2B` is a URL-encoded `+`):\n\n```\ncurl \'https://api.bitbucket.org/2.0/workspaces/my-workspace/search/code\'\\\n     \'?search_query=foo&fields=%2Bvalues.file.commit.repository\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 1,\n      "content_matches": [...],\n      "path_matches": [...],\n      "file": {\n        "commit": {\n          "type": "commit",\n          "hash": "ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b",\n          "links": {\n            "self": {\n              "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/commit/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            },\n            "html": {\n              "href": "https://bitbucket.org/my-workspace/demo/commits/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            }\n          },\n          "repository": {\n            "name": "demo",\n            "type": "repository",\n            "full_name": "my-workspace/demo",\n            "links": {\n              "self": {\n                "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo"\n              },\n              "html": {\n                "href": "https://bitbucket.org/my-workspace/demo"\n              },\n              "avatar": {\n                "href": "https://bytebucket.org/ravatar/%7B850e1749-781a-4115-9316-df39d0600e7a%7D?ts=default"\n              }\n            },\n            "uuid": "{850e1749-781a-4115-9316-df39d0600e7a}"\n          }\n        },\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        },\n        "path": "src/foo.py"\n      }\n    }\n  ]\n}\n```\n\nTry `fields=%2Bvalues.*.*.*.*` to get an idea what\'s possible.\n',
    successDescription: 'Successful search',
  })
  .input(
    v.object({
      workspace: v.string(),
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
