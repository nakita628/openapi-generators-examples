import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AddActionAliasRequestSchema,
  AddActionCombineRequestSchema,
  AddActionDaemonRequestSchema,
  AddActionForwardRequestSchema,
  AddActionReplyAllRequestSchema,
  AddActionReplyRequestSchema,
  AddActionResponseSchema,
  AddActionSendRequestSchema,
  AddActionSmsRequestSchema,
  AddActionWebhookRequestSchema,
  AddAddressRequestSchema,
  AddDomainRequestSchema,
  AddEmailVerificationRequestSchema,
  AddKeyResponseSchema,
  AddSmsVerificationRequestSchema,
  AddTriggerRequestSchema,
  AddTriggerResponseSchema,
  AddVerificationResponseSchema,
  AddWorkflowRequestSchema,
  AddWorkspaceRequestSchema,
  CheckDomainVerifySchema,
  CriteriaOperandSchema,
  CriteriaSchema,
  DomainResponseSchema,
  GetAllActionsResponseSchema,
  GetAllAddressesResponseSchema,
  GetAllDomainsResponseSchema,
  GetAllInputsResponseSchema,
  GetAllIntegrationsResponseSchema,
  GetAllKeysResponseSchema,
  GetAllTriggersResponseSchema,
  GetAllVerificationsResponseSchema,
  GetAllWorkflowsResponseSchema,
  GetAllWorkspacesResponseSchema,
  KeySchema,
  SendRequestSchema,
  SetWorkflowRequestSchema,
  UpdateUserRequestSchema,
  UserSchema,
} from './components'

export const contract = {
  getActions: oc
    .route({
      method: 'GET',
      path: '/actions',
      tags: ['actions'],
      summary: 'Get all actions for the user',
      successDescription: 'Successful operation',
    })
    .output(GetAllActionsResponseSchema),
  postActions: oc
    .route({
      method: 'POST',
      path: '/actions',
      tags: ['actions'],
      summary: 'Add an action',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(AddActionCombineRequestSchema).or(AddActionSmsRequestSchema)).or(
                      AddActionWebhookRequestSchema,
                    ),
                  ).or(AddActionDaemonRequestSchema),
                ).or(AddActionSendRequestSchema),
              ).or(AddActionForwardRequestSchema),
            ).or(AddActionForwardRequestSchema),
          ).or(AddActionReplyRequestSchema),
        ).or(AddActionReplyAllRequestSchema),
      ).or(AddActionAliasRequestSchema),
    )
    .output(AddActionResponseSchema),
  putActionsAction: oc
    .route({
      method: 'PUT',
      path: '/actions/{action}',
      tags: ['actions'],
      summary: 'Update an action key',
      successDescription: 'Successful update operation',
    })
    .input(type({ action: type('string') }))
    .output(KeySchema),
  deleteActionsAction: oc
    .route({
      method: 'DELETE',
      path: '/actions/{action}',
      tags: ['actions'],
      summary: 'Delete an action',
      successStatus: 204,
      successDescription: 'Successful delete operation',
    })
    .input(type({ action: type('string') })),
  getAddresses: oc
    .route({
      method: 'GET',
      path: '/addresses',
      tags: ['addresses'],
      summary: 'Get all addresses you have access to',
      successDescription: 'successful operation',
    })
    .output(GetAllAddressesResponseSchema),
  postAddresses: oc
    .route({
      method: 'POST',
      path: '/addresses',
      tags: ['addresses'],
      summary: 'Claim a new Mailscript address',
      successDescription: 'successful operation',
    })
    .input(AddAddressRequestSchema),
  deleteAddressesAddress: oc
    .route({
      method: 'DELETE',
      path: '/addresses/{address}',
      tags: ['addresses'],
      summary: 'Delete a mailscript address',
      successStatus: 204,
      successDescription: 'successful delete operation',
    })
    .input(type({ address: type('string') })),
  getAddressesAddressKeys: oc
    .route({
      method: 'GET',
      path: '/addresses/{address}/keys',
      tags: ['keys'],
      summary: 'List address keys',
      successDescription: 'successful operation',
    })
    .input(type({ address: type('string') }))
    .output(GetAllKeysResponseSchema),
  postAddressesAddressKeys: oc
    .route({
      method: 'POST',
      path: '/addresses/{address}/keys',
      tags: ['keys'],
      summary: 'Add address key',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      type({
        address: type('string'),
        name: type('string'),
        read: type('boolean'),
        write: type('boolean'),
      }),
    )
    .output(AddKeyResponseSchema),
  getAddressesAddressKeysKey: oc
    .route({
      method: 'GET',
      path: '/addresses/{address}/keys/{key}',
      tags: ['keys'],
      summary: 'Get address key',
      successDescription: 'successful operation',
    })
    .input(type({ address: type('string'), key: type('string') }))
    .output(KeySchema),
  putAddressesAddressKeysKey: oc
    .route({
      method: 'PUT',
      path: '/addresses/{address}/keys/{key}',
      tags: ['keys'],
      summary: 'Update an address key',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        address: type('string'),
        key: type('string'),
        name: type('string'),
        read: type('boolean'),
        write: type('boolean'),
      }),
    )
    .output(KeySchema),
  deleteAddressesAddressKeysKey: oc
    .route({
      method: 'DELETE',
      path: '/addresses/{address}/keys/{key}',
      tags: ['keys'],
      summary: 'Delete address key',
      successStatus: 204,
      successDescription: 'Successful delete operation',
    })
    .input(type({ address: type('string'), key: type('string') })),
  getDaemonsDaemonToken: oc
    .route({
      method: 'GET',
      path: '/daemons/{daemon}/token',
      tags: ['daemon'],
      summary: 'Get a token for opening a daemon connection',
      successDescription: 'Successful get operation',
    })
    .input(type({ daemon: type('string') }))
    .output(type({ token: 'string' })),
  getDomains: oc
    .route({
      method: 'GET',
      path: '/domains',
      tags: ['domains'],
      summary: 'Get all domains you have access to',
      successDescription: 'successful operation',
    })
    .output(GetAllDomainsResponseSchema),
  postDomains: oc
    .route({
      method: 'POST',
      path: '/domains',
      tags: ['domains'],
      summary: 'Claim a new Domain',
      successDescription: 'successful operation',
    })
    .input(AddDomainRequestSchema)
    .output(DomainResponseSchema),
  getDomainsVerifyDomain: oc
    .route({
      method: 'GET',
      path: '/domains/verify/{domain}',
      tags: ['domains'],
      summary: 'Get domain verification',
      successDescription: 'successful operation',
    })
    .input(type({ domain: type('string') }))
    .output(DomainResponseSchema),
  postDomainsVerifyDomain: oc
    .route({
      method: 'POST',
      path: '/domains/verify/{domain}',
      tags: ['domains'],
      summary: 'Check a new Domain',
      successDescription: 'successful operation',
    })
    .input(type({ domain: type('string') }))
    .output(CheckDomainVerifySchema),
  deleteDomainsDomain: oc
    .route({
      method: 'DELETE',
      path: '/domains/{domain}',
      tags: ['domains'],
      summary: 'Remove a domain',
      successDescription: 'successful operation',
    })
    .input(type({ domain: type('string') })),
  getInputs: oc
    .route({
      method: 'GET',
      path: '/inputs',
      tags: ['inputs'],
      summary: 'Get all inputs you have access to',
      successDescription: 'successful operation',
    })
    .input(type({ 'name?': type('string') }))
    .output(GetAllInputsResponseSchema),
  getIntegrations: oc
    .route({
      method: 'GET',
      path: '/integrations',
      tags: ['integrations'],
      summary: 'Get all integrations for the user',
      successDescription: 'Successful operation',
    })
    .output(GetAllIntegrationsResponseSchema),
  deleteIntegrationsIntegration: oc
    .route({
      method: 'DELETE',
      path: '/integrations/{integration}',
      tags: ['integrations'],
      summary: 'Delete an integration',
      successStatus: 204,
      successDescription: 'Successful delete operation',
    })
    .input(type({ integration: type('string') })),
  postSend: oc
    .route({
      method: 'POST',
      path: '/send',
      tags: ['send'],
      summary: 'Send an email',
      successDescription: 'successful operation',
    })
    .input(SendRequestSchema),
  getTriggers: oc
    .route({
      method: 'GET',
      path: '/triggers',
      tags: ['triggers'],
      summary: 'Get all triggers you have access to',
      successDescription: 'successful operation',
    })
    .output(GetAllTriggersResponseSchema),
  postTriggers: oc
    .route({
      method: 'POST',
      path: '/triggers',
      tags: ['triggers'],
      summary: 'Setup a trigger',
      successStatus: 201,
      successDescription: 'successful add operation',
    })
    .input(AddTriggerRequestSchema)
    .output(AddTriggerResponseSchema),
  putTriggersTrigger: oc
    .route({
      method: 'PUT',
      path: '/triggers/{trigger}',
      tags: ['triggers'],
      summary: 'Update a trigger',
      successDescription: 'Successful update operation',
    })
    .input(
      type({
        trigger: type('string'),
        criteria: type(CriteriaSchema).or(CriteriaOperandSchema),
        name: type('string'),
      }),
    ),
  deleteTriggersTrigger: oc
    .route({
      method: 'DELETE',
      path: '/triggers/{trigger}',
      tags: ['triggers'],
      summary: 'Delete a trigger',
      successStatus: 204,
      successDescription: 'Successful delete operation',
    })
    .input(type({ trigger: type('string') })),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['user'],
      summary: 'Get the authenticated user',
      successDescription: 'successful operation',
    })
    .output(UserSchema),
  putUser: oc
    .route({
      method: 'PUT',
      path: '/user',
      tags: ['user'],
      summary: 'Update a user',
      successDescription: 'Successful update operation',
    })
    .input(UpdateUserRequestSchema),
  getVerifications: oc
    .route({
      method: 'GET',
      path: '/verifications',
      tags: ['verifications'],
      summary: 'Get all verificats for the user',
      successDescription: 'Successful operation',
    })
    .output(GetAllVerificationsResponseSchema),
  postVerifications: oc
    .route({
      method: 'POST',
      path: '/verifications',
      tags: ['verifications'],
      summary: 'Start verification process for external email address or sms number',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(type(AddEmailVerificationRequestSchema).or(AddSmsVerificationRequestSchema))
    .output(AddVerificationResponseSchema),
  postVerificationsVerificationVerify: oc
    .route({
      method: 'POST',
      path: '/verifications/{verification}/verify',
      tags: ['verifications'],
      summary: 'Verify an email address or sms number with a code',
      successDescription: 'Successful operation',
    })
    .input(type({ verification: type('string') })),
  getWorkflows: oc
    .route({
      method: 'GET',
      path: '/workflows',
      tags: ['workflows'],
      summary: 'Get all workflows you have access to',
      successDescription: 'successful operation',
    })
    .output(GetAllWorkflowsResponseSchema),
  postWorkflows: oc
    .route({
      method: 'POST',
      path: '/workflows',
      tags: ['workflows'],
      summary: 'Setup workflow',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(AddWorkflowRequestSchema),
  postWorkflowsSet: oc
    .route({
      method: 'POST',
      path: '/workflows/set',
      tags: ['workflows'],
      summary: 'Set a property on a workflow',
      successStatus: 204,
      successDescription: 'Successful update operation',
    })
    .input(SetWorkflowRequestSchema),
  putWorkflowsWorkflow: oc
    .route({
      method: 'PUT',
      path: '/workflows/{workflow}',
      tags: ['workflows'],
      summary: 'Update an workflow',
      successDescription: 'Successful update operation',
    })
    .input(
      type({
        workflow: type('string'),
        action: type('string'),
        'active?': type('boolean'),
        input: type('string'),
        name: type('string'),
        'trigger?': type('string'),
      }),
    ),
  deleteWorkflowsWorkflow: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{workflow}',
      tags: ['workflows'],
      summary: 'Delete a workflow',
      successStatus: 204,
      successDescription: 'Successful delete operation',
    })
    .input(type({ workflow: type('string') })),
  getWorkspaces: oc
    .route({
      method: 'GET',
      path: '/workspaces',
      tags: ['workspaces'],
      summary: 'Get all workspaces you have access to',
      successDescription: 'successful operation',
    })
    .output(GetAllWorkspacesResponseSchema),
  postWorkspaces: oc
    .route({
      method: 'POST',
      path: '/workspaces',
      tags: ['workspaces'],
      summary: 'Claim a Mailscript workspace',
      description: 'An attendant address will be created as well',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(AddWorkspaceRequestSchema),
}
