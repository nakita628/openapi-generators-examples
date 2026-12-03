import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AutoDeploymentNullableSchema,
  CapabilitySchema,
  ManagedExecutionNullableSchema,
  ParameterSchema,
  RetainStacksOnAccountRemovalNullableSchema,
  TagSchema,
} from '../components'

export const getActionCreateStackSet = os
  .route({
    method: 'GET',
    path: '/#Action=CreateStackSet',
    description: 'Creates a stack set.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackSetName: z.string(),
      Description: z.string().min(1).max(1024).exactOptional(),
      TemplateBody: z.string().min(1).exactOptional(),
      TemplateURL: z.string().min(1).max(1024).exactOptional(),
      StackId: z.string().exactOptional(),
      Parameters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ParameterSchema),
        )
        .exactOptional(),
      Capabilities: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CapabilitySchema),
        )
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema).max(50),
        )
        .exactOptional(),
      AdministrationRoleARN: z.string().min(20).max(2048).exactOptional(),
      ExecutionRoleName: z
        .string()
        .regex(/[a-zA-Z_0-9+=,.@-]+/)
        .min(1)
        .max(64)
        .exactOptional(),
      PermissionModel: z.enum(['SERVICE_MANAGED', 'SELF_MANAGED']).exactOptional(),
      AutoDeployment: z
        .object({
          Enabled: z
            .intersection(
              AutoDeploymentNullableSchema,
              z
                .any()
                .meta({
                  description:
                    'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
                }),
            )
            .exactOptional(),
          RetainStacksOnAccountRemoval: z
            .intersection(
              RetainStacksOnAccountRemovalNullableSchema,
              z
                .any()
                .meta({
                  description:
                    'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
        })
        .exactOptional(),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .min(1)
        .max(128)
        .exactOptional(),
      ManagedExecution: z
        .object({
          Active: z
            .intersection(
              ManagedExecutionNullableSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        })
        .exactOptional(),
      Action: z.literal('CreateStackSet'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateStackSet = os
  .route({
    method: 'POST',
    path: '/#Action=CreateStackSet',
    description: 'Creates a stack set.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateStackSet'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
