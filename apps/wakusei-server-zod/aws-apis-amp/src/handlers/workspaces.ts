import { os } from '@orpc/server'
import * as z from 'zod'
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
  ListWorkspacesResponseSchema,
  PutAlertManagerDefinitionResponseSchema,
  PutRuleGroupsNamespaceResponseSchema,
  TagValueSchema,
  UpdateLoggingConfigurationResponseSchema,
} from '../components'

export const getWorkspacesWorkspaceIdAlertmanagerDefinition = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspaceId}/alertmanager/definition',
    description: 'Describes an alert manager definition.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
    }),
  )
  .output(DescribeAlertManagerDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceIdAlertmanagerDefinition = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspaceId}/alertmanager/definition',
    description: 'Create an alert manager definition.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
      data: z.string().meta({ description: 'The alert manager definition data.' }),
    }),
  )
  .output(CreateAlertManagerDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceIdAlertmanagerDefinition = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspaceId}/alertmanager/definition',
    description: 'Update an alert manager definition.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
      data: z.string().meta({ description: 'The alert manager definition data.' }),
    }),
  )
  .output(PutAlertManagerDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceIdAlertmanagerDefinition = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspaceId}/alertmanager/definition',
    description: 'Deletes an alert manager definition.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceIdLogging = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspaceId}/logging',
    description: 'Describes logging configuration.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
    }),
  )
  .output(DescribeLoggingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceIdLogging = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspaceId}/logging',
    description: 'Create logging configuration.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
      logGroupArn: z
        .string()
        .regex(
          /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
        )
        .meta({
          description:
            'The ARN of the CW log group to which the vended log data will be published.',
        }),
    }),
  )
  .output(CreateLoggingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceIdLogging = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspaceId}/logging',
    description: 'Update logging configuration.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
      logGroupArn: z
        .string()
        .regex(
          /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
        )
        .meta({
          description:
            'The ARN of the CW log group to which the vended log data will be published.',
        }),
    }),
  )
  .output(UpdateLoggingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceIdLogging = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspaceId}/logging',
    description: 'Delete logging configuration.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceIdRulegroupsnamespaces = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspaceId}/rulegroupsnamespaces',
    description: 'Lists rule groups namespaces.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      name: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'The namespace name that the rule group belong to.' })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({ description: 'A token used to access the next page in a paginated result set.' })
        .exactOptional(),
    }),
  )
  .output(ListRuleGroupsNamespacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceIdRulegroupsnamespaces = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspaceId}/rulegroupsnamespaces',
    description: 'Create a rule group namespace.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
      data: z.string().meta({ description: 'The rule groups namespace data.' }),
      name: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'The namespace name that the rule group belong to.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The list of tags assigned to the resource.' })
        .exactOptional(),
    }),
  )
  .output(CreateRuleGroupsNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaces = os
  .route({
    method: 'GET',
    path: '/workspaces',
    description: 'Lists all AMP workspaces, including workspaces being created or deleted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      alias: z
        .string()
        .min(1)
        .max(100)
        .meta({ description: 'A user-assigned workspace alias.' })
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .meta({ description: 'A token used to access the next page in a paginated result set.' })
        .exactOptional(),
    }),
  )
  .output(ListWorkspacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspaces = os
  .route({
    method: 'POST',
    path: '/workspaces',
    description: 'Creates a new AMP workspace.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      alias: z
        .string()
        .min(1)
        .max(100)
        .meta({ description: 'A user-assigned workspace alias.' })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The list of tags assigned to the resource.' })
        .exactOptional(),
    }),
  )
  .output(CreateWorkspaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceIdRulegroupsnamespacesName = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}',
    description: 'Describe a rule groups namespace.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'The namespace name that the rule group belong to.' }),
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
    }),
  )
  .output(DescribeRuleGroupsNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceIdRulegroupsnamespacesName = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}',
    description: 'Update a rule groups namespace.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'The namespace name that the rule group belong to.' }),
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
      data: z.string().meta({ description: 'The rule groups namespace data.' }),
    }),
  )
  .output(PutRuleGroupsNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceIdRulegroupsnamespacesName = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}',
    description: 'Delete a rule groups namespace.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'The namespace name that the rule group belong to.' }),
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceId = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspaceId}',
    description: 'Describes an existing AMP workspace.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
    }),
  )
  .output(DescribeWorkspaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceId = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspaceId}',
    description: 'Deletes an AMP workspace.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceIdAlias = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspaceId}/alias',
    description: 'Updates an AMP workspace alias.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      workspaceId: z
        .string()
        .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .min(1)
        .max(64)
        .meta({ description: 'A workspace ID.' }),
      alias: z
        .string()
        .min(1)
        .max(100)
        .meta({ description: 'A user-assigned workspace alias.' })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/[!-~]+/)
        .min(1)
        .max(64)
        .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
