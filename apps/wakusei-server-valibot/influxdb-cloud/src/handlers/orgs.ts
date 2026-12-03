import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  LimitSchema,
  LinksSchema,
  OrganizationSchema,
  OrganizationsSchema,
  PostOrganizationRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  SecretKeysResponseSchema,
} from '../components'

export const getOrgs = os
  .route({
    method: 'GET',
    path: '/orgs',
    tags: ['Organizations', 'Security and access endpoints'],
    summary: 'List organizations',
    description:
      'Lists [organizations](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization/).\n\nTo limit which organizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all organizations up to the default `limit`.\n\n#### InfluxDB Cloud\n\n- Only returns the organization that owns the token passed in the request.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/cloud/organizations/view-orgs/)\n',
    successDescription: 'Success. The response body contains a list of organizations.',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      descending: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      org: v.optional(v.string()),
      orgID: v.optional(v.string()),
      userID: v.optional(v.string()),
    }),
  )
  .output(OrganizationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgs = os
  .route({
    method: 'POST',
    path: '/orgs',
    tags: ['Organizations'],
    summary: 'Create an organization',
    description:
      "Creates an [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization)\nand returns the newly created organization.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to use this endpoint to create organizations.\n\n#### Related guides\n\n- [Manage organizations](https://docs.influxdata.com/influxdb/cloud/organizations)\n",
    successStatus: 201,
    successDescription: 'Created. The response body contains the organization information.',
  })
  .input(PostOrganizationRequestSchema)
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgID = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}',
    tags: ['Organizations', 'Security and access endpoints'],
    summary: 'Retrieve an organization',
    description:
      'Retrieves an organization.\n\nUse this endpoint to retrieve information for a specific organization.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/cloud/organizations/view-orgs/)\n',
    successDescription: 'Success.\nThe response body contains the organization information.\n',
  })
  .input(v.object({ orgID: v.string() }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgID = os
  .route({
    method: 'DELETE',
    path: '/orgs/{orgID}',
    tags: ['Organizations'],
    summary: 'Delete an organization',
    description:
      "Deletes an organization.\n\nDeleting an organization from InfluxDB Cloud can't be undone.\nOnce deleted, all data associated with the organization is removed.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. Returns an HTTP `204` status code if queued; _error_ otherwise.\n  3. Handles the delete asynchronously.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\nand then responds with success or failure.\n\n#### Limitations\n\n- Only one organization can be deleted per request.\n\n#### Related guides\n\n- [Delete organizations](https://docs.influxdata.com/influxdb/cloud/organizations/delete-orgs/)\n",
    successStatus: 204,
    successDescription:
      'Success.\n\n#### InfluxDB Cloud\n  - The organization is queued for deletion.\n\n#### InfluxDB OSS\n  - The organization is deleted.\n',
  })
  .input(v.object({ orgID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgID = os
  .route({
    method: 'PATCH',
    path: '/orgs/{orgID}',
    tags: ['Organizations'],
    summary: 'Update an organization',
    description:
      'Updates an organization.\n\nUse this endpoint to update properties\n(`name`, `description`) of an organization.\n\nUpdating an organization’s name affects all resources that reference the\norganization by name, including the following:\n\n- Queries\n- Dashboards\n- Tasks\n- Telegraf configurations\n- Templates\n\nIf you change an organization name, be sure to update the organization name\nin these resources as well.\n\n#### Related Guides\n\n- [Update an organization](https://docs.influxdata.com/influxdb/cloud/organizations/update-org/)\n',
    successDescription: 'Success. The response body contains the updated organization.',
  })
  .input(
    v.object({
      orgID: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The name of the organization.\n'))),
      description: v.optional(
        v.pipe(v.string(), v.description('The description of the organization.\n')),
      ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDSecrets = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/secrets',
    tags: ['Secrets', 'Security and access endpoints'],
    summary: 'List all secret keys for an organization',
    successDescription: 'A list of all secret keys',
  })
  .input(v.object({ orgID: v.string() }))
  .output(SecretKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgIDSecrets = os
  .route({
    method: 'PATCH',
    path: '/orgs/{orgID}/secrets',
    tags: ['Secrets'],
    summary: 'Update secrets in an organization',
    successStatus: 204,
    successDescription: 'Keys successfully patched',
  })
  .input(v.object({ orgID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDMembers = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/members',
    tags: ['Organizations', 'Security and access endpoints'],
    summary: 'List all members of an organization',
    description:
      "Lists all users that belong to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve\nmembers for.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
    successDescription:
      'Success.\nThe response body contains a list of all users within the organization.\n',
  })
  .input(v.object({ orgID: v.string() }))
  .output(ResourceMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgIDMembers = os
  .route({
    method: 'POST',
    path: '/orgs/{orgID}/members',
    tags: ['Organizations'],
    summary: 'Add a member to an organization',
    description:
      "Add a user to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add a member to.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
    successStatus: 201,
    successDescription: 'Success.\nThe response body contains the user information.\n',
  })
  .input(
    v.object({
      orgID: v.string(),
      id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
      ),
    }),
  )
  .output(ResourceMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgIDMembersUserID = os
  .route({
    method: 'DELETE',
    path: '/orgs/{orgID}/members/{userID}',
    tags: ['Organizations', 'Security and access endpoints'],
    summary: 'Remove a member from an organization',
    description:
      "Removes a member from an organization.\n\nUse this endpoint to remove a user's member privileges for an organization.\nRemoving member privileges removes the user's `read` and `write` permissions\nfrom the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to remove an\nowner from.\n\n#### Related guides\n\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
    successStatus: 204,
    successDescription: 'Success.\nThe user is no longer a member of the organization.\n',
  })
  .input(v.object({ userID: v.string(), orgID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDOwners = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/owners',
    tags: ['Organizations', 'Security and access endpoints'],
    summary: 'List all owners of an organization',
    description:
      "Lists all owners of an organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve a\nlist of owners from.\n",
    successDescription: 'A list of organization owners',
  })
  .input(v.object({ orgID: v.string() }))
  .output(ResourceOwnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgIDOwners = os
  .route({
    method: 'POST',
    path: '/orgs/{orgID}/owners',
    tags: ['Organizations'],
    summary: 'Add an owner to an organization',
    description:
      "Adds an owner to an organization.\n\nUse this endpoint to assign the organization `owner` role to a user.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add an owner for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n",
    successStatus: 201,
    successDescription:
      'Success. The user is an owner of the organization.\nThe response body contains the owner with role and user detail.\n',
  })
  .input(
    v.object({
      orgID: v.string(),
      id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
      ),
    }),
  )
  .output(ResourceOwnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgIDOwnersUserID = os
  .route({
    method: 'DELETE',
    path: '/orgs/{orgID}/owners/{userID}',
    tags: ['Organizations', 'Security and access endpoints'],
    summary: 'Remove an owner from an organization',
    description:
      "Removes an [owner](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner) from\nthe organization.\n\nOrganization owners have permission to delete organizations and remove user and member\npermissions from the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to\nremove an owner from.\n\n#### Related endpoints\n- [Authorizations](#tag/Authorizations-(API-tokens))\n",
    successStatus: 204,
    successDescription: 'Success.\nThe user is no longer an owner of the organization.\n',
  })
  .input(v.object({ userID: v.string(), orgID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgIDSecretsDelete = os
  .route({
    method: 'POST',
    path: '/orgs/{orgID}/secrets/delete',
    tags: ['Secrets', 'Security and access endpoints'],
    summary: 'Delete secrets from an organization',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Keys successfully patched',
  })
  .input(v.object({ orgID: v.string(), secrets: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgIDSecretsSecretID = os
  .route({
    method: 'DELETE',
    path: '/orgs/{orgID}/secrets/{secretID}',
    tags: ['Secrets', 'Security and access endpoints'],
    summary: 'Delete a secret from an organization',
    successStatus: 204,
    successDescription: 'Keys successfully deleted',
  })
  .input(v.object({ orgID: v.string(), secretID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDLimits = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/limits',
    tags: ['Limits'],
    summary: 'Retrieve limits for an organization',
    successDescription: 'Limits defined for the organization.',
  })
  .input(v.object({ orgID: v.string() }))
  .output(
    v.pipe(
      v.partial(v.object({ links: LinksSchema, limits: LimitSchema })),
      v.description('These are org limits similar to those configured in/by quartz.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDUsage = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/usage',
    tags: ['Usage'],
    summary: 'Retrieve usage for an organization',
    successDescription: 'Usage data',
  })
  .input(
    v.object({
      orgID: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      stop: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
