import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      StackSetName: v.string(),
      Description: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      StackId: v.optional(v.string()),
      Parameters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ParameterSchema),
        ),
      ),
      Capabilities: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CapabilitySchema),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagSchema),
          v.maxLength(50),
        ),
      ),
      AdministrationRoleARN: v.optional(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      ),
      ExecutionRoleName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z_0-9+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      ),
      PermissionModel: v.optional(v.picklist(['SERVICE_MANAGED', 'SELF_MANAGED'])),
      AutoDeployment: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Enabled: v.intersect([
                AutoDeploymentNullableSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
                  ),
                ),
              ]),
              RetainStacksOnAccountRemoval: v.intersect([
                RetainStacksOnAccountRemovalNullableSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
          ),
        ),
      ),
      CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
      ClientRequestToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      ),
      ManagedExecution: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Active: v.intersect([
                ManagedExecutionNullableSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
          ),
        ),
      ),
      Action: v.literal('CreateStackSet'),
      Version: v.literal('2010-05-15'),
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
  .input(v.object({ Action: v.literal('CreateStackSet'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
