import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdditionalCommentDTOSchema,
  ApprovalDTOSchema,
  AttachmentCreateResultDTOSchema,
  CSATFeedbackFullDTOSchema,
  CommentDTOSchema,
  CustomerRequestCreateMetaDTOSchema,
  CustomerRequestDTOSchema,
  EntityPropertySchema,
  OrganizationCreateDTOSchema,
  OrganizationDTOSchema,
  PagedDTOApprovalDTOSchema,
  PagedDTOArticleDTOSchema,
  PagedDTOAssetsWorkspaceDTOSchema,
  PagedDTOAttachmentDTOSchema,
  PagedDTOCommentDTOSchema,
  PagedDTOCustomerRequestDTOSchema,
  PagedDTOCustomerRequestStatusDTOSchema,
  PagedDTOCustomerTransitionDTOSchema,
  PagedDTOInsightWorkspaceDTOSchema,
  PagedDTOIssueBeanSchema,
  PagedDTOOrganizationDTOSchema,
  PagedDTOQueueDTOSchema,
  PagedDTORequestTypeDTOSchema,
  PagedDTORequestTypeGroupDTOSchema,
  PagedDTOServiceDeskDTOSchema,
  PagedDTOSlaInformationDTOSchema,
  PagedDTOUserDTOSchema,
  PropertyKeysSchema,
  QueueDTOSchema,
  RequestCreateDTOSchema,
  RequestNotificationSubscriptionDTOSchema,
  RequestTypeDTOSchema,
  RequestTypePermissionCheckResponseSchema,
  RequestValidationResultDTOSchema,
  ServiceDeskDTOSchema,
  SlaInformationDTOSchema,
  SoftwareInfoDTOSchema,
  UserDTOSchema,
} from '../components'

export const getRestServicedeskapiAssetsWorkspace = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/assets/workspace',
    tags: ['Assets'],
    summary: 'Get assets workspaces',
    description:
      'Returns a list of Assets workspace IDs. Include a workspace ID in the path to access the [Assets REST APIs](https://developer.atlassian.com/cloud/assets/rest).\n\n**[Permissions](#permissions) required**: Any',
    successDescription: 'Returned if the request is successful.',
  })
  .input(
    v.object({
      start: v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(PagedDTOAssetsWorkspaceDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiCustomer = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/customer',
    tags: ['Customer'],
    summary: 'Create customer',
    description:
      "This method adds a customer to the Jira Service Management instance by passing a JSON file including an email address and display name. The display name does not need to be unique. The record's identifiers, `name` and `key`, are automatically generated from the request details.\n\n**[Permissions](#permissions) required**: Jira Administrator Global permission",
    successStatus: 201,
    successDescription: 'Returns the customer details.',
  })
  .input(
    v.object({
      strictConflictStatusCode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      displayName: v.optional(
        v.pipe(v.string(), v.description("Customer's name for display in the UI.")),
      ),
      email: v.optional(v.pipe(v.string(), v.description("Customer's email address."))),
      fullName: v.optional(
        v.pipe(v.string(), v.description("Deprecated, please use 'displayName'.")),
      ),
    }),
  )
  .output(UserDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiCustomerSkipPermissionCheck = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/customer/skip-permission-check',
    summary: 'Create customer',
    description:
      'Creates a customer account on behalf of jsd-nutmeg.\n\nThis endpoint is restricted to jsd-nutmeg via ASAP authentication. It provides the same capability as the public \\{@code POST /servicedeskapi/customer\\} endpoint, but does not require a User Context Token (UCT) or Connect app user \\\\u2014 authorization is enforced entirely via the ASAP token.\n\nNo user permission checks are performed; \\{@code null\\} is passed as the acting user to bypass the permission check in the underlying service.',
    successStatus: 201,
    successDescription: '201 response',
  })
  .input(
    v.object({
      strictConflictStatusCode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      displayName: v.optional(
        v.pipe(v.string(), v.description("Customer's name for display in the UI.")),
      ),
      email: v.optional(v.pipe(v.string(), v.description("Customer's email address."))),
      fullName: v.optional(
        v.pipe(v.string(), v.description("Deprecated, please use 'displayName'.")),
      ),
    }),
  )
  .output(UserDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccess = os
  .route({
    method: 'PUT',
    path: '/rest/servicedeskapi/customer/user/{accountId}/revoke-portal-only-access',
    tags: ['Customer'],
    summary: 'Revoke portal only access for user',
    description:
      'This method revokes portal-only access for a particular user, removing their ability to log in to the Jira Service Management customer portal as a portal-only user. After revocation, the user cannot submit or view requests through the portal.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).',
    successStatus: 204,
    successDescription: 'Returned if the request is successful.',
  })
  .input(v.object({ accountId: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiInfo = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/info',
    tags: ['Info'],
    summary: 'Get info',
    description:
      'This method retrieves information about the Jira Service Management instance such as software version, builds, and related links.\n\n**[Permissions](#permissions) required**: None, the user does not need to be logged in.',
    successDescription: 'Returns the runtime information for the Jira Service Management instance.',
  })
  .output(SoftwareInfoDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiInsightWorkspace = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/insight/workspace',
    tags: ['Assets'],
    summary: 'Get insight workspaces',
    description: 'This endpoint is deprecated, please use /assets/workspace/.',
    successDescription: '200 response',
  })
  .input(
    v.object({
      start: v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(PagedDTOInsightWorkspaceDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiKnowledgebaseArticle = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/knowledgebase/article',
    tags: ['Knowledgebase'],
    summary: 'Get articles',
    description:
      'Returns articles which match the given query string across all service desks.\n\n**[Permissions](#permissions) required**: Permission to access the [customer portal](https://confluence.atlassian.com/servicedeskcloud/configuring-the-customer-portal-732528918.html).',
    successDescription: 'Returns the articles, on the specified page of the results.',
  })
  .input(
    v.object({
      query: v.string(),
      highlight: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
      cursor: v.optional(v.string()),
      prev: v.optional(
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
  .output(PagedDTOArticleDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiKnowledgebaseArticleViewPageId = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/knowledgebase/article/view/{pageId}',
    summary: 'View knowledge base article',
    successDescription: '200 response',
  })
  .input(
    v.object({
      pageId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiOrganization = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/organization',
    tags: ['Organization'],
    summary: 'Get organizations',
    description:
      'This method returns a list of organizations in the Jira Service Management instance. Use this method when you want to present a list of organizations or want to locate an organization by name.\n\n**[Permissions](#permissions) required**: Any. However, to fetch organizations based on `accountId` the user must have a Service Desk agent license.\n\n**Response limitations**: If the user is a customer, only those organizations of which the customer is a member are listed.',
    successDescription: 'Returns paginated list of organizations.',
  })
  .input(
    v.object({
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
      accountId: v.optional(v.string()),
    }),
  )
  .output(PagedDTOOrganizationDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiOrganization = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/organization',
    tags: ['Organization'],
    summary: 'Create organization',
    description:
      'This method creates an organization by passing the name of the organization.\n\n**[Permissions](#permissions) required**: Service desk administrator or agent. Note: Permission to create organizations can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
    successStatus: 201,
    successDescription:
      'Returns the created organization or the existing organization if name already exists.',
  })
  .input(OrganizationCreateDTOSchema)
  .output(OrganizationDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiOrganizationOrganizationId = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/organization/{organizationId}',
    tags: ['Organization'],
    summary: 'Get organization',
    description:
      'This method returns details of an organization. Use this method to get organization details whenever your application component is passed an organization ID but needs to display other organization details.\n\nTo get organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Any\n\n**Response limitations**: Customers can only retrieve organization of which they are members.',
    successDescription: 'Returns the requested organization.',
  })
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(OrganizationDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiOrganizationOrganizationId = os
  .route({
    method: 'DELETE',
    path: '/rest/servicedeskapi/organization/{organizationId}',
    tags: ['Organization'],
    summary: 'Delete organization',
    description:
      'This method deletes an organization. Note that the organization is deleted regardless of other associations it may have. For example, associations with service desks.\n\n**[Permissions](#permissions) required**: Jira administrator.',
    successStatus: 204,
    successDescription: 'Returned if the organization was deleted.',
  })
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiOrganizationOrganizationIdProperty = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/organization/{organizationId}/property',
    tags: ['Organization'],
    summary: 'Get properties keys',
    description:
      'Returns the keys of all organization properties. Organization properties are a type of entity property which are available to the API only, and not shown in Jira Service Management. [Learn more](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).\n\nTo get organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Any\n\n**Response limitations**: Customers can only access properties of organizations of which they are members.',
    successDescription: 'Returned if the organization was found.',
  })
  .input(v.object({ organizationId: v.string() }))
  .output(PropertyKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/organization/{organizationId}/property/{propertyKey}',
    tags: ['Organization'],
    summary: 'Get property',
    description:
      "Returns the value of an organization property. Use this method to obtain the JSON content for an organization's property. Organization properties are a type of entity property which are available to the API only, and not shown in Jira Service Management. [Learn more](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).\n\nTo get organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Any\n\n**Response limitations**: Customers can only access properties of organizations of which they are members.",
    successDescription: "Returns the organization's property.",
  })
  .input(v.object({ organizationId: v.string(), propertyKey: v.string() }))
  .output(EntityPropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey = os
  .route({
    method: 'PUT',
    path: '/rest/servicedeskapi/organization/{organizationId}/property/{propertyKey}',
    tags: ['Organization'],
    summary: 'Set property',
    description:
      'Sets the value of an organization property. Use this resource to store custom data against an organization. Organization properties are a type of entity property which are available to the API only, and not shown in Jira Service Management. [Learn more](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).\n\nTo store organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Service Desk Administrator or Agent.\n\nNote: Permission to manage organizations can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
    successDescription: 'Returned if the organization property was updated.',
  })
  .input(v.object({ organizationId: v.string(), propertyKey: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey = os
  .route({
    method: 'DELETE',
    path: '/rest/servicedeskapi/organization/{organizationId}/property/{propertyKey}',
    tags: ['Organization'],
    summary: 'Delete property',
    description:
      'Removes an organization property. Organization properties are a type of entity property which are available to the API only, and not shown in Jira Service Management. [Learn more](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).\n\nFor operations relating to organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Service Desk Administrator or Agent.\n\nNote: Permission to manage organizations can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
    successStatus: 204,
    successDescription: 'Returned if the organization property was removed.',
  })
  .input(v.object({ organizationId: v.string(), propertyKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiOrganizationOrganizationIdUser = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/organization/{organizationId}/user',
    tags: ['Organization'],
    summary: 'Get users in organization',
    description:
      'This method returns all the users associated with an organization. Use this method where you want to provide a list of users for an organization or determine if a user is associated with an organization.\n\n**[Permissions](#permissions) required**: Service desk administrator or agent.',
    successDescription:
      'Returns a paged list of users associated with the organization, ordered by their accountId.',
  })
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOUserDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiOrganizationOrganizationIdUser = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/organization/{organizationId}/user',
    tags: ['Organization'],
    summary: 'Add users to organization',
    description:
      'This method adds users to an organization.\n\n**[Permissions](#permissions) required**: Service desk administrator or agent. Note: Permission to add users to an organization can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
    successStatus: 204,
    successDescription:
      'Returned if all the users were valid and added to the organization, no response payload is provided.',
  })
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      accountIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of customers, specific by account IDs, to add to or remove from the organization.',
          ),
        ),
      ),
      usernames: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiOrganizationOrganizationIdUser = os
  .route({
    method: 'DELETE',
    path: '/rest/servicedeskapi/organization/{organizationId}/user',
    tags: ['Organization'],
    summary: 'Remove users from organization',
    description:
      'This method removes users from an organization.\n\n**[Permissions](#permissions) required**: Service desk administrator or agent. Note: Permission to delete users from an organization can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
    successStatus: 204,
    successDescription:
      'The request completed successfully. No additional content will be sent in the response.',
  })
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      accountIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of customers, specific by account IDs, to add to or remove from the organization.',
          ),
        ),
      ),
      usernames: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequest = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request',
    tags: ['Request'],
    summary: 'Get customer requests',
    description:
      'This method returns all customer requests for the user executing the query.\n\nThe returned customer requests are ordered chronologically by the latest activity on each request. For example, the latest status transition or comment.\n\n**[Permissions](#permissions) required**: Permission to access the specified service desk.\n\n**Response limitations**: For customers, the list returned will include request they created (or were created on their behalf) or are participating in only.',
    successDescription: 'Returns the customer requests, on the specified page of the results.',
  })
  .input(
    v.object({
      searchTerm: v.optional(v.string()),
      requestOwnership: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.string(), '')),
        ),
      ),
      requestStatus: v.optional(v.string()),
      approvalStatus: v.optional(v.string()),
      organizationId: v.optional(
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
      ),
      serviceDeskId: v.optional(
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
      ),
      requestTypeId: v.optional(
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
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.string(), '')),
        ),
      ),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOCustomerRequestDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiRequest = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/request',
    tags: ['Request'],
    summary: 'Create customer request',
    description:
      "This method creates a customer request in a service desk.\n\nThe JSON request must include the service desk and customer request type, as well as any fields that are required for the request type. A list of the fields required by a customer request type can be obtained using [servicedesk/\\{serviceDeskId\\}/requesttype/\\{requestTypeId\\}/field](#api-servicedesk-serviceDeskId-requesttype-requestTypeId-field-get).\n\nThe fields required for a customer request type depend on the user's permissions:\n\n *  `raiseOnBehalfOf` is not available to Users who have the customer permission only.\n *  `requestParticipants` is not available to Users who have the customer permission only or if the feature is turned off for customers.\n\n`requestFieldValues` is a map of Jira field IDs and their values. See [Field input formats](#fieldformats), for details of each field's JSON semantics and the values they can take.\n\n**[Permissions](#permissions) required**: Permission to create requests in the specified service desk.",
    successStatus: 201,
    successDescription: 'Returned if the customer request was created.',
  })
  .input(RequestCreateDTOSchema)
  .output(CustomerRequestDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiRequestValidate = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/request/validate',
    tags: ['Request'],
    summary: 'Validate customer request',
    description:
      'Validates a customer request payload without creating (persisting) a request.\n\nThis endpoint runs exactly the same structural and semantic validations as [Create customer request](#api-request-post) \\\\u2014 including ProForma form validation \\\\u2014 but performs **no mutation**: no issue is created and no side effects (attachments, comments, analytics) run.\n\nThe response is intentionally verbose and structured so that it can be consumed by automated agents (for example an LLM repairing an invalid payload): every failure carries a machine-readable location (field id / form entity) and a human-readable reason. A valid payload returns HTTP 200 with \\{@code valid: true\\}; an invalid payload returns HTTP 400 with \\{@code valid: false\\} together with the field, form and general validation errors.\n\n**[Permissions](#permissions) required**: Permission to create requests in the specified service desk.',
    successDescription:
      'Returned with the validation result. \\{@code valid\\} is true when the payload is valid.',
  })
  .input(RequestCreateDTOSchema)
  .output(RequestValidationResultDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKey = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}',
    tags: ['Request'],
    summary: 'Get customer request by id or key',
    description:
      'This method returns a customer request.\n\n**[Permissions](#permissions) required**: Permission to access the specified service desk.\n\n**Response limitations**: For customers, only a request they created, was created on their behalf, or they are participating in will be returned.\n\n**Note:** `requestFieldValues` does not include hidden fields. To get a list of request type fields that includes hidden fields, see [/rest/servicedeskapi/servicedesk/\\{serviceDeskId\\}/requesttype/\\{requestTypeId\\}/field](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-requesttype-requesttypeid-field-get)',
    successDescription: 'Returns the customer request.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.string(), '')),
        ),
      ),
    }),
  )
  .output(CustomerRequestDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyApproval = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/approval',
    tags: ['Request'],
    summary: 'Get approvals',
    description:
      'This method returns all approvals on a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
    successDescription: "Returns the customer request's approvals.",
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOApprovalDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/approval/{approvalId}',
    tags: ['Request'],
    summary: 'Get approval by id',
    description:
      'This method returns an approval. Use this method to determine the status of an approval and the list of approvers.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
    successDescription: 'Returns the requested approval.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      approvalId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ApprovalDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/approval/{approvalId}',
    tags: ['Request'],
    summary: 'Answer approval',
    description:
      'This method enables a user to **Approve** or **Decline** an approval on a customer request. The approval is assumed to be owned by the user making the call.\n\n**[Permissions](#permissions) required**: User is assigned to the approval request.',
    successDescription: 'Returns the updated approval.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      approvalId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      decision: v.optional(
        v.pipe(
          v.picklist(['approve', 'decline']),
          v.description('Response to the approval request.'),
        ),
      ),
    }),
  )
  .output(ApprovalDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyAttachment = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/attachment',
    tags: ['Request'],
    summary: 'Get attachments for request',
    description:
      'This method returns all the attachments for a customer requests.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.\n\n**Response limitations**: Customers will only get a list of public attachments.',
    successDescription: 'Returns the visible attachments from the customer request.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      start: v.pipe(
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
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      limit: v.pipe(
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
          '50',
        ),
        v.metadata({ default: 50 }),
      ),
    }),
  )
  .output(PagedDTOAttachmentDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiRequestIssueIdOrKeyAttachment = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/attachment',
    tags: ['Request'],
    summary: 'Create comment with attachment',
    description:
      'This method creates a comment on a customer request using one or more attachment files (uploaded using [servicedeskapi/servicedesk/\\{serviceDeskId\\}/attachTemporaryFile](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-attachtemporaryfile-post)), with the visibility set by `public`. See\n\n *  GET [servicedeskapi/request/\\{issueIdOrKey\\}/attachment](./#api-rest-servicedeskapi-request-issueidorkey-attachment-get)\n *  GET [servicedeskapi/request/\\{issueIdOrKey\\}/comment/\\{commentId\\}/attachment](./#api-rest-servicedeskapi-request-issueidorkey-comment-commentid-attachment-get)\n\n**[Permissions](#permissions) required**: Permission to add an attachment.\n\n**Request limitations**: Customers can set public visibility only.',
    successStatus: 201,
    successDescription: 'Returns the attachments and comment.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      additionalComment: v.optional(
        v.pipe(AdditionalCommentDTOSchema, v.description('Additional content of the comment')),
      ),
      public: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Controls whether the comment and its attachments are visible to customers',
          ),
        ),
      ),
      temporaryAttachmentIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of IDs for the temporary attachments to be added to the customer request.',
          ),
        ),
      ),
    }),
  )
  .output(AttachmentCreateResultDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentId = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/attachment/{attachmentId}',
    tags: ['Request'],
    summary: 'Get attachment content',
    description:
      'Returns the contents of an attachment.\n\nTo return a thumbnail of the attachment, use [servicedeskapi/request/\\{issueIdOrKey\\}/attachment/\\{attachmentId\\}/thumbnail](./#api-rest-servicedeskapi-request-issueidorkey-attachment-attachmentid-thumbnail-get).\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    successDescription: '200 response',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      attachmentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnail = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/attachment/{attachmentId}/thumbnail',
    tags: ['Request'],
    summary: 'Get attachment thumbnail',
    description:
      'Returns the thumbnail of an attachment.\n\nTo return the attachment contents, use [servicedeskapi/request/\\{issueIdOrKey\\}/attachment/\\{attachmentId\\}](#api-rest-servicedeskapi-request-issueidorkey-attachment-attachmentid-get).\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    successDescription: '200 response',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      attachmentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyComment = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/comment',
    tags: ['Request'],
    summary: 'Get request comments',
    description:
      "This method returns all comments on a customer request. No permissions error is provided if, for example, the user doesn't have access to the service desk or request, the method simply returns an empty response.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.\n\n**Response limitations**: Customers are returned public comments only.",
    successDescription: 'Returns the comments, on the specified page of the results.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      public: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      internal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.string(), '')),
        ),
      ),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOCommentDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiRequestIssueIdOrKeyComment = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/comment',
    tags: ['Request'],
    summary: 'Create request comment',
    description:
      'This method creates a public or private (internal) comment on a customer request, with the comment visibility set by `public`. The user recorded as the author of the comment.\n\n**[Permissions](#permissions) required**: User has Add Comments permission.\n\n**Request limitations**: Customers can set comments to public visibility only.',
    successStatus: 201,
    successDescription: 'Returns the comment.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      body: v.optional(v.pipe(v.string(), v.description('Content of the comment.'))),
      public: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the comment is public (true) or private/internal (false).',
          ),
        ),
      ),
    }),
  )
  .output(CommentDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyCommentCommentId = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/comment/{commentId}',
    tags: ['Request'],
    summary: 'Get request comment by id',
    description:
      "This method returns details of a customer request's comment.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.\n\n**Response limitations**: Customers can only view public comments on requests where they are the reporter or a participant whereas agents can see both internal and public comments.",
    successDescription: 'Returns the comment.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      commentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.string(), '')),
        ),
      ),
    }),
  )
  .output(CommentDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachment = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/comment/{commentId}/attachment',
    tags: ['Request'],
    summary: 'Get comment attachments',
    description:
      'This method returns the attachments referenced in a comment.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.\n\n**Response limitations**: Customers can only view public comments, and retrieve their attachments, on requests where they are the reporter or a participant whereas agents can see both internal and public comments.',
    successDescription: 'Returns the attachments, on the specified page of the results.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      commentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOAttachmentDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyNotification = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/notification',
    tags: ['Request'],
    summary: 'Get subscription status',
    description:
      "This method returns the notification subscription status of the user making the request. Use this method to determine if the user is subscribed to a customer request's notifications.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.",
    successDescription: 'Returns the status of the notification subscription.',
  })
  .input(v.object({ issueIdOrKey: v.string() }))
  .output(RequestNotificationSubscriptionDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestServicedeskapiRequestIssueIdOrKeyNotification = os
  .route({
    method: 'PUT',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/notification',
    tags: ['Request'],
    summary: 'Subscribe',
    description:
      'This method subscribes the user to receiving notifications from a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
    successStatus: 204,
    successDescription: 'Returns if the user was subscribed.',
  })
  .input(v.object({ issueIdOrKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiRequestIssueIdOrKeyNotification = os
  .route({
    method: 'DELETE',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/notification',
    tags: ['Request'],
    summary: 'Unsubscribe',
    description:
      'This method unsubscribes the user from notifications from a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
    successStatus: 204,
    successDescription: 'Returns if the user was unsubscribed.',
  })
  .input(v.object({ issueIdOrKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyParticipant = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/participant',
    tags: ['Request'],
    summary: 'Get request participants',
    description:
      'This method returns a list of all the participants on a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
    successDescription:
      "Returns the customer request's participants, on the specified page of the results.",
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOUserDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiRequestIssueIdOrKeyParticipant = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/participant',
    tags: ['Request'],
    summary: 'Add request participants',
    description:
      'This method adds participants to a customer request.\n\n**[Permissions](#permissions) required**: Permission to manage participants on the customer request.\n\nNote, participants can be added when creating a customer request using the [request](#api-request-post) resource, by defining the participants in the `requestParticipants` field.',
    successDescription: 'Returns the participants added to the customer request.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      accountIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of users, specified by account IDs, to add to or remove as participants in the request.',
          ),
        ),
      ),
      usernames: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
        ),
      ),
    }),
  )
  .output(PagedDTOUserDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiRequestIssueIdOrKeyParticipant = os
  .route({
    method: 'DELETE',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/participant',
    tags: ['Request'],
    summary: 'Remove request participants',
    description:
      'This method removes participants from a customer request.\n\n**[Permissions](#permissions) required**: Permission to manage participants on the customer request.',
    successDescription:
      "Returns the first page of the customer request's participants (after removal of the users).",
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      accountIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of users, specified by account IDs, to add to or remove as participants in the request.',
          ),
        ),
      ),
      usernames: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
        ),
      ),
    }),
  )
  .output(PagedDTOUserDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeySla = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/sla',
    tags: ['Request'],
    summary: 'Get sla information',
    description:
      'This method returns all the SLA records on a customer request. A customer request can have zero or more SLAs. Each SLA can have recordings for zero or more "completed cycles" and zero or 1 "ongoing cycle". Each cycle includes information on when it started and stopped, and whether it breached the SLA goal.\n\n**[Permissions](#permissions) required**:\n\n *  Agent for the Service Desk containing the queried customer request, AND\n *  Browse Projects permission on the project containing the customer request, including any restrictions imposed by issue security schemes or custom permission schemes on the specific issue.',
    successDescription:
      'Returns the SLA records on the customer request, on the specified page of the results.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOSlaInformationDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricId = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/sla/{slaMetricId}',
    tags: ['Request'],
    summary: 'Get sla information by id',
    description:
      'This method returns the details for an SLA on a customer request.\n\n**[Permissions](#permissions) required**:\n\n *  Agent for the Service Desk containing the queried customer request, AND\n *  Browse Projects permission on the project containing the customer request, including any restrictions imposed by issue security schemes or custom permission schemes on the specific issue.',
    successDescription: 'Returns the SLA record, on the specified page of the results.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      slaMetricId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SlaInformationDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyStatus = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/status',
    tags: ['Request'],
    summary: 'Get customer request status',
    description:
      'This method returns a list of all the statuses a customer Request has achieved. A status represents the state of an issue in its workflow. An issue can have one active status only. The list returns the status history in chronological order, most recent (current) status first.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
    successDescription:
      "Returns the customer request's status history, on the specified page of the results.",
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOCustomerRequestStatusDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestIssueIdOrKeyTransition = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/transition',
    tags: ['Request'],
    summary: 'Get customer transitions',
    description:
      'This method returns a list of transitions, the workflow processes that moves a customer request from one status to another, that the user can perform on a request. Use this method to provide a user with a list if the actions they can take on a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
    successDescription: 'Returns the transitions available to the user on the customer request.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOCustomerTransitionDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiRequestIssueIdOrKeyTransition = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/request/{issueIdOrKey}/transition',
    tags: ['Request'],
    summary: 'Perform customer transition',
    description:
      'This method performs a customer transition for a given request and transition. An optional comment can be included to provide a reason for the transition.\n\n**[Permissions](#permissions) required**: The user must be able to view the request and have the Transition Issues permission. If a comment is passed the user must have the Add Comments permission.',
    successStatus: 204,
    successDescription: 'Returned if the request is transitioned.',
  })
  .input(
    v.object({
      issueIdOrKey: v.string(),
      additionalComment: v.optional(
        v.pipe(
          AdditionalCommentDTOSchema,
          v.description('Comment explaining the reason for the transition.'),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.description('ID of the transition to be performed.'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequestRequestIdOrKeyFeedback = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/request/{requestIdOrKey}/feedback',
    tags: ['Request'],
    summary: 'Get feedback',
    description:
      "This method retrieves a feedback of a request using it's `requestKey` or `requestId`\n\n**[Permissions](#permissions) required**: User has view request permissions.",
    successDescription: 'Returns the comment.',
  })
  .input(v.object({ requestIdOrKey: v.string() }))
  .output(CSATFeedbackFullDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiRequestRequestIdOrKeyFeedback = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/request/{requestIdOrKey}/feedback',
    tags: ['Request'],
    summary: 'Post feedback',
    description:
      "This method adds a feedback on an request using it's `requestKey` or `requestId`\n\n**[Permissions](#permissions) required**: User must be the reporter or an Atlassian Connect app.",
    successStatus: 201,
    successDescription: 'Returns the comment.',
  })
  .input(
    v.object({
      requestIdOrKey: v.string(),
      comment: v.optional(
        v.pipe(
          AdditionalCommentDTOSchema,
          v.description('(Optional) The comment provided with this feedback.'),
        ),
      ),
      rating: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'A numeric representation of the rating, this must be an integer value between 1 and 5.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description('Indicates the type of feedback, supported values: `csat`.'),
        ),
      ),
    }),
  )
  .output(CSATFeedbackFullDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiRequestRequestIdOrKeyFeedback = os
  .route({
    method: 'DELETE',
    path: '/rest/servicedeskapi/request/{requestIdOrKey}/feedback',
    tags: ['Request'],
    summary: 'Delete feedback',
    description:
      "This method deletes the feedback of request using it's `requestKey` or `requestId`\n\n**[Permissions](#permissions) required**: User must be the reporter or an Atlassian Connect app.",
    successStatus: 204,
    successDescription: 'No content.',
  })
  .input(v.object({ requestIdOrKey: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiRequesttype = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/requesttype',
    tags: ['Requesttype'],
    summary: 'Get all request types',
    description:
      'This method returns all customer request types used in the Jira Service Management instance, optionally filtered by a query string.\n\nUse [servicedeskapi/servicedesk/\\{serviceDeskId\\}/requesttype](#api-servicedesk-serviceDeskId-requesttype-get) to find the customer request types supported by a specific service desk.\n\nThe returned list of customer request types can be filtered using the `searchQuery` parameter. The parameter is matched against the customer request types\' `name` or `description`. For example, searching for "Install", "Inst", "Equi", or "Equipment" will match a customer request type with the *name* "Equipment Installation Request".\n\n**Note:** This API by default will filter out request types hidden in the portal (i.e. request types without groups and request types where a user doesn\'t have permission) when `searchQuery` is provided, unless `includeHiddenRequestTypesInSearch` is set to true. Restricted request types will not be returned for those who aren\'t admins.\n\n**[Permissions](#permissions) required**: Any',
    successDescription: 'Returns the request types, on the specified page of the results.',
  })
  .input(
    v.object({
      searchQuery: v.optional(v.string()),
      serviceDeskId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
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
          ),
        ),
      ),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.string(), '')),
        ),
      ),
      includeHiddenRequestTypesInSearch: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      restrictionStatus: v.optional(v.string()),
    }),
  )
  .output(PagedDTORequestTypeDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedesk = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk',
    tags: ['Servicedesk'],
    summary: 'Get service desks',
    description:
      'This method returns all the service desks in the Jira Service Management instance that the user has permission to access. Use this method where you need a list of service desks or need to locate a service desk by name or keyword.\n\n**Note:** This method will be slow if the instance has hundreds of service desks. If you want to fetch a single service desk by its ID, use [/rest/servicedeskapi/servicedesk/\\{serviceDeskId\\}](./#api-rest-servicedeskapi-servicedesk-servicedeskid-get) instead.\n\n**[Permissions](#permissions) required**: Any',
    successDescription: 'Returns the service desks, on the specified page of the results.',
  })
  .input(
    v.object({
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOServiceDeskDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskId = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}',
    tags: ['Servicedesk'],
    summary: 'Get service desk by id',
    description:
      "This method returns a service desk. Use this method to get service desk details whenever your application component is passed a service desk ID but needs to display other service desk details.\n\n**[Permissions](#permissions) required**: Permission to access the Service Desk. For example, being the Service Desk's Administrator or one of its Agents or Users.",
    successDescription: 'Returns the requested service desk.',
  })
  .input(v.object({ serviceDeskId: v.string() }))
  .output(ServiceDeskDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFile = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/attachTemporaryFile',
    tags: ['Servicedesk'],
    summary: 'Attach temporary file',
    description:
      'This method adds one or more temporary attachments to a service desk, which can then be permanently attached to a customer request using [servicedeskapi/request/\\{issueIdOrKey\\}/attachment](#api-request-issueIdOrKey-attachment-post).\n\n**Note**: It is possible for a service desk administrator to turn off the ability to add attachments to a service desk.\n\nThis method expects a multipart request. The media-type multipart/form-data is defined in RFC 1867. Most client libraries have classes that make dealing with multipart posts simple. For instance, in Java the Apache HTTP Components library provides [MultiPartEntity](http://hc.apache.org/httpcomponents-client-ga/httpmime/apidocs/org/apache/http/entity/mime/MultipartEntity.html).\n\nBecause this method accepts multipart/form-data, it has XSRF protection on it. This means you must submit a header of X-Atlassian-Token: no-check with the request or it will be blocked.\n\nThe name of the multipart/form-data parameter that contains the attachments must be `file`.\n\nFor example, to upload a file called `myfile.txt` in the Service Desk with ID 10001 use\n\n    curl -D- -u customer:customer -X POST -H "X-ExperimentalApi: opt-in" -H "X-Atlassian-Token: no-check" -F "file=@myfile.txt" https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/10001/attachTemporaryFile\n\n**[Permissions](#permissions) required**: Permission to add attachments in this Service Desk.',
    successStatus: 201,
    successDescription: 'Returns if the file(s) were attached.',
  })
  .input(v.object({ serviceDeskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdCustomer = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer',
    tags: ['Servicedesk'],
    summary: 'Get customers',
    description:
      'This method returns a list of the customers on a service desk.\n\nThe returned list of customers can be filtered using the `query` parameter. The parameter is matched against customers\' `displayName`, `name`, or `email`. For example, searching for "John", "Jo", "Smi", or "Smith" will match a user with display name "John Smith".\n\n**[Permissions](#permissions) required**: Permission to view this Service Desk\'s customers.',
    successDescription: "Returns the service desk's customer list.",
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      query: v.optional(v.string()),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOUserDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiServicedeskServiceDeskIdCustomer = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer',
    tags: ['Servicedesk'],
    summary: 'Add customers',
    description:
      'Adds one or more customers to a service desk. If any of the passed customers are associated with the service desk, no changes will be made for those customers and the resource returns a 204 success code.\n\n**[Permissions](#permissions) required**: Service desk administrator',
    successStatus: 204,
    successDescription:
      'Returned if all the customers were added to the service desk or were already associated with the service desk.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      accountIds: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'List of users, specified by account IDs, to add to or remove from a service desk.',
          ),
        ),
      ),
      usernames: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiServicedeskServiceDeskIdCustomer = os
  .route({
    method: 'DELETE',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer',
    tags: ['Servicedesk'],
    summary: 'Remove customers',
    description:
      'This method removes one or more customers from a service desk. The service desk must have closed access. If any of the passed customers are not associated with the service desk, no changes will be made for those customers and the resource returns a 204 success code.\n\n**[Permissions](#permissions) required**: Services desk administrator',
    successStatus: 204,
    successDescription:
      'Returned if the customers were removed from the service desk, or any of the customers were not associated with the service desk.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      accountIds: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'List of users, specified by account IDs, to add to or remove from a service desk.',
          ),
        ),
      ),
      usernames: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerInvite = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer/invite',
    tags: ['Servicedesk'],
    summary: 'Invite customer',
    description:
      "This method invites a customer to a specified service desk by sending them an email invitation, creating a new customer account if one does not already exist. The display name does not need to be unique. The record's identifiers, `name` and `key`, are automatically generated from the request details.\n\n**[Permissions](#permissions) required**: Jira Administrator Global permission & Service desk administrator",
    successStatus: 201,
    successDescription: 'Returns the customer details.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      strictConflictStatusCode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      displayName: v.optional(
        v.pipe(v.string(), v.description("Customer's name for display in the UI.")),
      ),
      email: v.optional(v.pipe(v.string(), v.description("Customer's email address."))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheck = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer/skip-permission-check',
    summary: 'Add customers',
    description:
      'Adds one or more customers to a service desk on behalf of jsd-nutmeg.\n\nThis endpoint is restricted to jsd-nutmeg via ASAP authentication. It provides the same capability as the public \\{@code POST /servicedeskapi/servicedesk/\\{serviceDeskId\\}/customer\\} endpoint, but does not require a User Context Token (UCT) or Connect app user \\\\u2014 authorization is enforced entirely via the ASAP token.\n\nNo user permission checks are performed; \\{@code null\\} is passed as the acting user to bypass the permission check in the underlying service.\n\nIf any of the passed customers are already associated with the service desk, no changes will be made for those customers and the resource returns a 204 success code.',
    successStatus: 204,
    successDescription:
      'The request completed successfully. No additional content will be sent in the response.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      accountIds: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'List of users, specified by account IDs, to add to or remove from a service desk.',
          ),
        ),
      ),
      usernames: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticle = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/knowledgebase/article',
    tags: ['Servicedesk'],
    summary: 'Get articles',
    description:
      'Returns articles which match the given query and belong to the knowledge base linked to the service desk.\n\n**[Permissions](#permissions) required**: Permission to access the service desk.',
    successDescription: 'Returns the articles, on the specified page of the results.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      query: v.string(),
      highlight: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
      cursor: v.optional(v.string()),
      prev: v.optional(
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
  .output(PagedDTOArticleDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdOrganization = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/organization',
    tags: ['Organization'],
    summary: 'Get organizations',
    description:
      "This method returns a list of all organizations associated with a service desk.\n\n**[Permissions](#permissions) required**: Service desk's agent.",
    successDescription: 'Returns the requested organizations list.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
      accountId: v.optional(v.string()),
    }),
  )
  .output(PagedDTOOrganizationDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiServicedeskServiceDeskIdOrganization = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/organization',
    tags: ['Organization'],
    summary: 'Add organization',
    description:
      "This method adds an organization to a service desk. If the organization ID is already associated with the service desk, no change is made and the resource returns a 204 success code.\n\n**[Permissions](#permissions) required**: Service desk's agent.",
    successStatus: 204,
    successDescription:
      'Returned if the organization was added or the organization was already associated with the service desk.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      organizationId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiServicedeskServiceDeskIdOrganization = os
  .route({
    method: 'DELETE',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/organization',
    tags: ['Organization'],
    summary: 'Remove organization',
    description:
      "This method removes an organization from a service desk. If the organization ID does not match an organization associated with the service desk, no change is made and the resource returns a 204 success code.\n\n**[Permissions](#permissions) required**: Service desk's agent.",
    successStatus: 204,
    successDescription:
      'Returned if the organization was removed from the service desk or no such organization was associated with the service desk.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      organizationId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdQueue = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/queue',
    tags: ['Servicedesk'],
    summary: 'Get queues',
    description:
      "This method returns the queues in a service desk. To include a customer request count for each queue (in the `issueCount` field) in the response, set the query parameter `includeCount` to true (its default is false).\n\n**[Permissions](#permissions) required**: service desk's Agent.",
    successDescription:
      'Returns the queues of the service desk, on the specified page of the results.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      includeCount: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOQueueDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdQueueQueueId = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/queue/{queueId}',
    tags: ['Servicedesk'],
    summary: 'Get queue',
    description:
      "This method returns a specific queues in a service desk. To include a customer request count for the queue (in the `issueCount` field) in the response, set the query parameter `includeCount` to true (its default is false).\n\n**[Permissions](#permissions) required**: service desk's Agent.",
    successDescription: 'Returns the specific queue of the service desk.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      queueId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      includeCount: v.optional(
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
  .output(QueueDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssue = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/queue/{queueId}/issue',
    tags: ['Servicedesk'],
    summary: 'Get issues in queue',
    description:
      "This method returns the customer requests in a queue. Only fields that the queue is configured to show are returned. For example, if a queue is configured to show description and due date, then only those two fields are returned for each customer request in the queue.\n\n**[Permissions](#permissions) required**: Service desk's agent.",
    successDescription:
      'Returns the customer requests belonging to the queue, on the specified page of the results.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      queueId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTOIssueBeanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttype = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype',
    tags: ['Servicedesk'],
    summary: 'Get request types',
    description:
      'This method returns all customer request types from a service desk. There are two parameters for filtering the returned list:\n\n *  `groupId` which filters the results to items in the customer request type group.\n *  `searchQuery` which is matched against request types\' `name` or `description`. For example, the strings "Install", "Inst", "Equi", or "Equipment" will match a request type with the *name* "Equipment Installation Request".\n\n**Note:** This API by default will filter out request types hidden in the portal (i.e. request types without groups and request types where a user doesn\'t have permission) when `searchQuery` is provided, unless `includeHiddenRequestTypesInSearch` is set to true. Restricted request types will not be returned for those who aren\'t admins.\n\n**[Permissions](#permissions) required**: Permission to access the service desk.',
    successDescription:
      'Returns the requested customer request types, on the specified page of the results.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      groupId: v.optional(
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
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.string(), '')),
        ),
      ),
      searchQuery: v.optional(v.string()),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
      includeHiddenRequestTypesInSearch: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      restrictionStatus: v.optional(v.string()),
    }),
  )
  .output(PagedDTORequestTypeDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiServicedeskServiceDeskIdRequesttype = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype',
    tags: ['Servicedesk'],
    summary: 'Create request type',
    description:
      "This method enables a customer request type to be added to a service desk based on an issue type. Note that not all customer request type fields can be specified in the request and these fields are given the following default values:\n\n *  Request type icon is given the headset icon.\n *  Request type groups is left empty, which means this customer request type will not be visible on the [customer portal](https://confluence.atlassian.com/servicedeskcloud/configuring-the-customer-portal-732528918.html).\n *  Request type status mapping is left empty, so the request type has no custom status mapping but inherits the status map from the issue type upon which it is based.\n *  Request type field mapping is set to show the required fields as specified by the issue type used to create the customer request type.\n\n  \nThese fields can be updated by a service desk administrator using the **Request types** option in **Project settings**.  \nRequest Types are created in next-gen projects by creating Issue Types. Please use the Jira Cloud Platform Create issue type endpoint instead.\n\n**[Permissions](#permissions) required**: Service desk's administrator",
    successDescription: 'Returns the customer request type created.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the request type on the service desk.')),
      ),
      helpText: v.optional(
        v.pipe(v.string(), v.description('Help text for the request type on the service desk.')),
      ),
      issueTypeId: v.optional(
        v.pipe(v.string(), v.description('ID of the request type to add to the service desk.')),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('Name of the request type on the service desk.')),
      ),
    }),
  )
  .output(RequestTypeDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheck = os
  .route({
    method: 'POST',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/permissions/check',
    tags: ['Servicedesk'],
    summary: 'Check request type permissions',
    description:
      "Returns:\n\n *  a list of request type IDs where the given user has permission to administer.\n *  a list of request type IDs where the given user has permission to submit the request.\n\nIf no account ID is provided, the operation returns details for the logged in user.\n\nNote that:\n\n *  invalid request type IDs are ignored.\n *  a maximum of 50 request types can be checked.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* or *Project Administrator* to check the permissions for other users.\n\nHowever, Connect apps can make a call from the app server to the product to obtain permission details for any user, without admin permission. This Connect app ability doesn't apply to calls made using AP.request() in a browser.",
    successDescription: 'Returned if the request is successful.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      accountId: v.optional(v.pipe(v.string(), v.description('The account ID of a user.'))),
      permissions: v.optional(
        v.pipe(
          v.array(v.picklist(['canCreateRequest', 'canAdminister'])),
          v.description('List of requested permissions.'),
        ),
      ),
      requestTypeIds: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description('List of request type IDs.'),
        ),
      ),
    }),
  )
  .output(RequestTypePermissionCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}',
    tags: ['Servicedesk'],
    summary: 'Get request type by id',
    description:
      'This method returns a customer request type from a service desk.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required**: Permission to access the service desk.',
    successDescription: 'Returns the customer request type item.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      requestTypeId: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.string(), '')),
        ),
      ),
    }),
  )
  .output(RequestTypeDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId = os
  .route({
    method: 'DELETE',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}',
    tags: ['Servicedesk'],
    summary: 'Delete request type',
    description:
      'This method deletes a customer request type from a service desk, and removes it from all customer requests.  \nThis only supports classic projects.\n\n**[Permissions](#permissions) required**: Service desk administrator.',
    successStatus: 204,
    successDescription: 'Returned if the request type is deleted.',
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      requestTypeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdField = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/field',
    tags: ['Servicedesk'],
    summary: 'Get request type fields',
    description:
      "This method returns the fields for a service desk's customer request type.\n\nAlso, the following information about the user's permissions for the request type is returned:\n\n *  `canRaiseOnBehalfOf` returns `true` if the user has permission to raise customer requests on behalf of other customers. Otherwise, returns `false`.\n *  `canAddRequestParticipants` returns `true` if the user can add customer request participants. Otherwise, returns `false`.\n\n**[Permissions](#permissions) required**: Permission to view the Service Desk. However, hidden fields would be visible to only Service desk's Administrator.",
    successDescription:
      "Returns the request type's fields and user permission details, on the specified page of the results.",
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      requestTypeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.string(), '')),
        ),
      ),
    }),
  )
  .output(CustomerRequestCreateMetaDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdProperty = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property',
    tags: ['Servicedesk'],
    summary: 'Get properties keys',
    description:
      'Returns the keys of all properties for a request type.\n\nProperties for a Request Type in next-gen are stored as Issue Type properties and therefore the keys of all properties for a request type are also available by calling the Jira Cloud Platform [Get issue type property keys](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-get) endpoint.\n\n**[Permissions](#permissions) required**: The user must have permission to view the request type.',
    successDescription: 'Returned if the request type was found.',
  })
  .input(
    v.object({
      requestTypeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      serviceDeskId: v.string(),
    }),
  )
  .output(PropertyKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey =
  os
    .route({
      method: 'GET',
      path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property/{propertyKey}',
      tags: ['Servicedesk'],
      summary: 'Get property',
      description:
        'Returns the value of the property from a request type.\n\nProperties for a Request Type in next-gen are stored as Issue Type properties and therefore also available by calling the Jira Cloud Platform [Get issue type property](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-propertyKey-get) endpoint.\n\n**[Permissions](#permissions) required**: User must have permission to view the request type.',
      successDescription: 'Returned if the request type property was returned.',
    })
    .input(
      v.object({
        serviceDeskId: v.string(),
        requestTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        propertyKey: v.string(),
      }),
    )
    .output(EntityPropertySchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey =
  os
    .route({
      method: 'PUT',
      path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property/{propertyKey}',
      tags: ['Servicedesk'],
      summary: 'Set property',
      description:
        'Sets the value of a request type property. Use this resource to store custom data against a request type.\n\nProperties for a Request Type in next-gen are stored as Issue Type properties and therefore can also be set by calling the Jira Cloud Platform [Set issue type property](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-propertyKey-put) endpoint.\n\n**[Permissions](#permissions) required**: Jira project administrator with a Jira Service Management agent license.',
      successDescription: 'Returned if the request type property is updated.',
    })
    .input(
      v.object({
        serviceDeskId: v.string(),
        requestTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        propertyKey: v.string(),
      }),
    )
    .output(v.any())
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey =
  os
    .route({
      method: 'DELETE',
      path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property/{propertyKey}',
      tags: ['Servicedesk'],
      summary: 'Delete property',
      description:
        'Removes a property from a request type.\n\nProperties for a Request Type in next-gen are stored as Issue Type properties and therefore can also be deleted by calling the Jira Cloud Platform [Delete issue type property](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-propertyKey-delete) endpoint.\n\n**[Permissions](#permissions) required**: Jira project administrator with a Jira Service Management agent license.',
      successStatus: 204,
      successDescription: 'Returned if the request type property was removed.',
    })
    .input(
      v.object({
        serviceDeskId: v.string(),
        requestTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        propertyKey: v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroup = os
  .route({
    method: 'GET',
    path: '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttypegroup',
    tags: ['Servicedesk'],
    summary: 'Get request type groups',
    description:
      "This method returns a service desk's customer request type groups. Jira Service Management administrators can arrange the customer request type groups in an arbitrary order for display on the customer portal; the groups are returned in this order.\n\n**[Permissions](#permissions) required**: Permission to view the service desk.",
    successDescription:
      "Returns the service desk's customer request type groups, on the specified page of the results.",
  })
  .input(
    v.object({
      serviceDeskId: v.string(),
      start: v.optional(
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
      ),
      limit: v.optional(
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
      ),
    }),
  )
  .output(PagedDTORequestTypeGroupDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
