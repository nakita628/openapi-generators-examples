import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      StackSetName: type('string'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'StackId?': type('string'),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ParameterSchema).array(),
      ),
      'Capabilities?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CapabilitySchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      'AdministrationRoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'ExecutionRoleName?': type('string')
        .and(/[a-zA-Z_0-9+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'PermissionModel?': type("'SERVICE_MANAGED' | 'SELF_MANAGED'"),
      'AutoDeployment?': type({
        'Enabled?': type(AutoDeploymentNullableSchema).and(
          type('unknown').describe(
            'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
          ),
        ),
        'RetainStacksOnAccountRemoval?': type(RetainStacksOnAccountRemovalNullableSchema).and(
          type('unknown').describe(
            'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
          ),
        ),
      }).describe(
        '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
      ),
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'ManagedExecution?': type({
        'Active?': type(ManagedExecutionNullableSchema).and(
          type('unknown').describe(
            "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
          ),
        ),
      }).describe(
        'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
      ),
      Action: type("'CreateStackSet'"),
      Version: type("'2010-05-15'"),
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
  .input(type({ Action: type("'CreateStackSet'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
