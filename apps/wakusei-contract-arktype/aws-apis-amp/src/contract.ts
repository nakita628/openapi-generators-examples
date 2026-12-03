import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        data: type('string').describe('The alert manager definition data.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        data: type('string').describe('The alert manager definition data.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        logGroupArn: type('string')
          .and(
            /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
          )
          .describe('The ARN of the CW log group to which the vended log data will be published.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        logGroupArn: type('string')
          .and(
            /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
          )
          .describe('The ARN of the CW log group to which the vended log data will be published.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'name?': type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        'nextToken?': type('string').describe(
          'A token used to access the next page in a paginated result set.',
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        data: type('string').describe('The rule groups namespace data.'),
        name: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The list of tags assigned to the resource.',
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
      type({
        'alias?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('A user-assigned workspace alias.'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string').describe(
          'A token used to access the next page in a paginated result set.',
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
      type({
        'alias?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('A user-assigned workspace alias.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The list of tags assigned to the resource.',
        ),
      }),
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
      type({
        name: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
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
      type({
        name: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        data: type('string').describe('The rule groups namespace data.'),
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
      type({
        name: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
      }),
    ),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags you have assigned to the resource.',
      successDescription: 'Success',
    })
    .input(type({ resourceArn: type('string') }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Creates tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string'),
        tags: type({ '[string]': TagValueSchema }).describe(
          'The list of tags assigned to the resource.',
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
      type({
        resourceArn: type('string'),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagKeySchema).array(),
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
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'alias?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('A user-assigned workspace alias.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
      }),
    ),
}
