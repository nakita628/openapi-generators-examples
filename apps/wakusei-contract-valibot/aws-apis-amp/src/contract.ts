import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CreateAlertManagerDefinitionResponseSchema,
  CreateLoggingConfigurationResponseSchema,
  CreateRuleGroupsNamespaceResponseSchema,
  CreateWorkspaceResponseSchema,
  DescribeAlertManagerDefinitionResponseSchema,
  DescribeLoggingConfigurationResponseSchema,
  DescribeRuleGroupsNamespaceResponseSchema,
  DescribeWorkspaceResponseSchema,
  ListRuleGroupsNamespacesResponseSchema,
  ListTagsForResourceResponseSchema,
  ListWorkspacesResponseSchema,
  PutAlertManagerDefinitionResponseSchema,
  PutRuleGroupsNamespaceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateLoggingConfigurationResponseSchema,
} from './components'

export const contract = {
  getWorkspacesWorkspaceIdAlertmanagerDefinition: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspaceId}/alertmanager/definition',
      description: 'Describes an alert manager definition.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .output(DescribeAlertManagerDefinitionResponseSchema),
  postWorkspacesWorkspaceIdAlertmanagerDefinition: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspaceId}/alertmanager/definition',
      description: 'Create an alert manager definition.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The alert manager definition data.')),
      }),
    )
    .output(CreateAlertManagerDefinitionResponseSchema),
  putWorkspacesWorkspaceIdAlertmanagerDefinition: oc
    .route({
      method: 'PUT',
      path: '/workspaces/{workspaceId}/alertmanager/definition',
      description: 'Update an alert manager definition.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The alert manager definition data.')),
      }),
    )
    .output(PutAlertManagerDefinitionResponseSchema),
  deleteWorkspacesWorkspaceIdAlertmanagerDefinition: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/{workspaceId}/alertmanager/definition',
      description: 'Deletes an alert manager definition.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
      }),
    ),
  getWorkspacesWorkspaceIdLogging: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspaceId}/logging',
      description: 'Describes logging configuration.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .output(DescribeLoggingConfigurationResponseSchema),
  postWorkspacesWorkspaceIdLogging: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspaceId}/logging',
      description: 'Create logging configuration.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        logGroupArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ),
          v.description(
            'The ARN of the CW log group to which the vended log data will be published.',
          ),
        ),
      }),
    )
    .output(CreateLoggingConfigurationResponseSchema),
  putWorkspacesWorkspaceIdLogging: oc
    .route({
      method: 'PUT',
      path: '/workspaces/{workspaceId}/logging',
      description: 'Update logging configuration.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        logGroupArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ),
          v.description(
            'The ARN of the CW log group to which the vended log data will be published.',
          ),
        ),
      }),
    )
    .output(UpdateLoggingConfigurationResponseSchema),
  deleteWorkspacesWorkspaceIdLogging: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/{workspaceId}/logging',
      description: 'Delete logging configuration.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
      }),
    ),
  getWorkspacesWorkspaceIdRulegroupsnamespaces: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspaceId}/rulegroupsnamespaces',
      description: 'Lists rule groups namespaces.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('The namespace name that the rule group belong to.'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token used to access the next page in a paginated result set.'),
          ),
        ),
      }),
    )
    .output(ListRuleGroupsNamespacesResponseSchema),
  postWorkspacesWorkspaceIdRulegroupsnamespaces: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspaceId}/rulegroupsnamespaces',
      description: 'Create a rule group namespace.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The list of tags assigned to the resource.'),
          ),
        ),
      }),
    )
    .output(CreateRuleGroupsNamespaceResponseSchema),
  getWorkspaces: oc
    .route({
      method: 'GET',
      path: '/workspaces',
      description: 'Lists all AMP workspaces, including workspaces being created or deleted.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        alias: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token used to access the next page in a paginated result set.'),
          ),
        ),
      }),
    )
    .output(ListWorkspacesResponseSchema),
  postWorkspaces: oc
    .route({
      method: 'POST',
      path: '/workspaces',
      description: 'Creates a new AMP workspace.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          alias: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
          tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The list of tags assigned to the resource.'),
          ),
        }),
      ),
    )
    .output(CreateWorkspaceResponseSchema),
  getWorkspacesWorkspaceIdRulegroupsnamespacesName: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}',
      description: 'Describe a rule groups namespace.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .output(DescribeRuleGroupsNamespaceResponseSchema),
  putWorkspacesWorkspaceIdRulegroupsnamespacesName: oc
    .route({
      method: 'PUT',
      path: '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}',
      description: 'Update a rule groups namespace.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
      }),
    )
    .output(PutRuleGroupsNamespaceResponseSchema),
  deleteWorkspacesWorkspaceIdRulegroupsnamespacesName: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}',
      description: 'Delete a rule groups namespace.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
      }),
    ),
  getWorkspacesWorkspaceId: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspaceId}',
      description: 'Describes an existing AMP workspace.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .output(DescribeWorkspaceResponseSchema),
  deleteWorkspacesWorkspaceId: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/{workspaceId}',
      description: 'Deletes an AMP workspace.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
      }),
    ),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags you have assigned to the resource.',
      successDescription: 'Success',
    })
    .input(v.object({ resourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Creates tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The list of tags assigned to the resource.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Deletes tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postWorkspacesWorkspaceIdAlias: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspaceId}/alias',
      description: 'Updates an AMP workspace alias.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        alias: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
      }),
    ),
}
