import { type } from 'arktype'

export const ActionCombineSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  'list?': 'string[]',
  name: 'string',
  owner: 'string',
  output: 'unknown',
  config: 'unknown',
})

export type ActionCombineSchema = typeof ActionCombineSchema.infer

export const ActionSendSchema = type({
  config: type({ 'html?': 'string', subject: 'string', 'text?': 'string', type: 'string' }),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  name: 'string',
  output: 'string',
  owner: 'string',
})

export type ActionSendSchema = typeof ActionSendSchema.infer

export const AddActionAliasRequestSchema = type({
  config: type({ 'alias?': 'string', 'type?': "'alias'" }),
  name: 'string',
  type: "'mailscript-email'",
})

export type AddActionAliasRequestSchema = typeof AddActionAliasRequestSchema.infer

export const AddActionCombineRequestSchema = type({ list: 'string[]', name: 'string' })

export type AddActionCombineRequestSchema = typeof AddActionCombineRequestSchema.infer

export const AddActionDaemonRequestSchema = type({
  config: type({ body: 'string', 'daemon?': 'string' }),
  name: 'string',
  type: "'daemon'",
})

export type AddActionDaemonRequestSchema = typeof AddActionDaemonRequestSchema.infer

export const AddActionForwardRequestSchema = type({
  config: type({ forward: 'string', from: 'string', key: 'string', type: "'forward'" }),
  name: 'string',
  type: "'mailscript-email'",
})

export type AddActionForwardRequestSchema = typeof AddActionForwardRequestSchema.infer

export const AddActionReplyAllRequestSchema = type({
  config: type({
    from: 'string',
    'html?': 'string',
    key: 'string',
    'text?': 'string',
    type: "'replyAll'",
  }),
  name: 'string',
  type: "'mailscript-email'",
})

export type AddActionReplyAllRequestSchema = typeof AddActionReplyAllRequestSchema.infer

export const AddActionReplyRequestSchema = type({
  config: type({
    from: 'string',
    'html?': 'string',
    key: 'string',
    'text?': 'string',
    type: "'reply'",
  }),
  name: 'string',
  type: "'mailscript-email'",
})

export type AddActionReplyRequestSchema = typeof AddActionReplyRequestSchema.infer

export const AddActionResponseSchema = type({ id: 'string' })

export type AddActionResponseSchema = typeof AddActionResponseSchema.infer

export const AddActionSendRequestSchema = type({
  config: type({
    from: 'string',
    'html?': 'string',
    key: 'string',
    subject: 'string',
    'text?': 'string',
    'to?': 'string',
    'type?': "'send'",
    send: 'unknown',
  }),
  name: 'string',
  type: "'mailscript-email'",
})

export type AddActionSendRequestSchema = typeof AddActionSendRequestSchema.infer

export const AddActionSmsRequestSchema = type({
  config: type({ number: 'string', text: 'string' }),
  name: 'string',
  type: "'sms'",
})

export type AddActionSmsRequestSchema = typeof AddActionSmsRequestSchema.infer

export const AddActionWebhookRequestSchema = type({
  config: type({
    body: 'string',
    opts: type({ headers: type({}), method: "'POST' | 'GET' | 'DELETE'" }),
    url: 'string',
  }),
  name: 'string',
  type: "'webhook'",
})

export type AddActionWebhookRequestSchema = typeof AddActionWebhookRequestSchema.infer

export const AddAddressRequestSchema = type({ address: 'string' })

export type AddAddressRequestSchema = typeof AddAddressRequestSchema.infer

export const AddDomainRequestSchema = type({ domain: 'string' })

export type AddDomainRequestSchema = typeof AddDomainRequestSchema.infer

export const AddEmailVerificationRequestSchema = type({ email: 'string', type: "'email'" })

export type AddEmailVerificationRequestSchema = typeof AddEmailVerificationRequestSchema.infer

export const AddKeyRequestSchema = type({ name: 'string', read: 'boolean', write: 'boolean' })

export type AddKeyRequestSchema = typeof AddKeyRequestSchema.infer

export const AddKeyResponseSchema = type({ 'id?': 'string' })

export type AddKeyResponseSchema = typeof AddKeyResponseSchema.infer

export const AddSmsVerificationRequestSchema = type({ sms: 'string', type: "'sms'" })

export type AddSmsVerificationRequestSchema = typeof AddSmsVerificationRequestSchema.infer

export const CriteriaSchema = type({
  'domain?': 'string',
  'from?': 'string',
  'hasAttachments?': 'boolean',
  'hasTheWords?': 'string',
  'sentTo?': 'string',
  'subjectContains?': 'string',
}).narrow((data) => Object.keys(data).length >= 1)

export type CriteriaSchema = typeof CriteriaSchema.infer

export const CriteriaOperandSchema = type({ 'and?': 'string[]', 'or?': 'string[]' }).narrow(
  (data) => Object.keys(data).length >= 1,
)

export type CriteriaOperandSchema = typeof CriteriaOperandSchema.infer

export const AddTriggerRequestSchema = type({
  criteria: type(CriteriaSchema).or(CriteriaOperandSchema),
  name: 'string',
})

export type AddTriggerRequestSchema = typeof AddTriggerRequestSchema.infer

export const AddTriggerResponseSchema = type({ id: 'string' })

export type AddTriggerResponseSchema = typeof AddTriggerResponseSchema.infer

export const AddVerificationResponseSchema = type({ id: 'string' })

export type AddVerificationResponseSchema = typeof AddVerificationResponseSchema.infer

export const AddWorkflowRequestSchema = type({
  action: 'string',
  'active?': 'boolean',
  input: 'string',
  name: 'string',
  'trigger?': 'string',
})

export type AddWorkflowRequestSchema = typeof AddWorkflowRequestSchema.infer

export const AddWorkspaceRequestSchema = type({ workspace: 'string' })

export type AddWorkspaceRequestSchema = typeof AddWorkspaceRequestSchema.infer

export const AddressSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  'displayName?': 'string',
  id: 'string',
  owner: 'string',
})

export type AddressSchema = typeof AddressSchema.infer

export const CheckDomainVerifySchema = type({ domain: 'string', success: 'boolean' })

export type CheckDomainVerifySchema = typeof CheckDomainVerifySchema.infer

export const DomainResponseSchema = type({
  domain: 'string',
  records: type(type({ name: 'string', type: 'string', value: 'string' })).array(),
})

export type DomainResponseSchema = typeof DomainResponseSchema.infer

export const ErrorResponseSchema = type({ error: 'string' })

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const GetAllActionsResponseSchema = type({
  list: type(type(ActionSendSchema).or(ActionCombineSchema)).array(),
})

export type GetAllActionsResponseSchema = typeof GetAllActionsResponseSchema.infer

export const GetAllAddressesResponseSchema = type({ list: type(AddressSchema).array() })

export type GetAllAddressesResponseSchema = typeof GetAllAddressesResponseSchema.infer

export const GetAllDomainsResponseSchema = type({ 'id?': 'string[]', list: 'unknown' })

export type GetAllDomainsResponseSchema = typeof GetAllDomainsResponseSchema.infer

export const MailscriptEmailInputSchema = type({
  address: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  name: 'string',
  owner: 'string',
  type: "'mailescript-email'",
})

export type MailscriptEmailInputSchema = typeof MailscriptEmailInputSchema.infer

export const GetAllInputsResponseSchema = type({ list: type(MailscriptEmailInputSchema).array() })

export type GetAllInputsResponseSchema = typeof GetAllInputsResponseSchema.infer

export const IntegrationSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  type: "'google'",
})

export type IntegrationSchema = typeof IntegrationSchema.infer

export const GetAllIntegrationsResponseSchema = type({ list: type(IntegrationSchema).array() })

export type GetAllIntegrationsResponseSchema = typeof GetAllIntegrationsResponseSchema.infer

export const KeySchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  name: 'string',
  read: 'boolean',
  write: 'boolean',
})

export type KeySchema = typeof KeySchema.infer

export const GetAllKeysResponseSchema = type({ list: type(KeySchema).array() })

export type GetAllKeysResponseSchema = typeof GetAllKeysResponseSchema.infer

export const TriggerSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  criteria: CriteriaSchema,
  'displayName?': 'string',
  id: 'string',
  name: 'string',
  owner: 'string',
})

export type TriggerSchema = typeof TriggerSchema.infer

export const GetAllTriggersResponseSchema = type({ list: type(TriggerSchema).array() })

export type GetAllTriggersResponseSchema = typeof GetAllTriggersResponseSchema.infer

export const VerificationEmailSchema = type({
  'email?': 'string',
  'id?': 'string',
  'type?': "'email'",
  'verified?': 'boolean',
  'verifiedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'verifiedBy?': 'string',
})

export type VerificationEmailSchema = typeof VerificationEmailSchema.infer

export const VerificationSmsSchema = type({
  'id?': 'string',
  'sms?': 'string',
  'type?': "'sms'",
  'verified?': 'boolean',
  'verifiedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'verifiedBy?': 'string',
})

export type VerificationSmsSchema = typeof VerificationSmsSchema.infer

export const GetAllVerificationsResponseSchema = type({
  list: type(type(VerificationEmailSchema).or(VerificationSmsSchema)).array(),
})

export type GetAllVerificationsResponseSchema = typeof GetAllVerificationsResponseSchema.infer

export const WorkflowSchema = type({
  action: 'string',
  'active?': 'boolean',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  input: 'string',
  name: 'string',
  owner: 'string',
  trigger: 'string',
})

export type WorkflowSchema = typeof WorkflowSchema.infer

export const GetAllWorkflowsResponseSchema = type({ list: type(WorkflowSchema).array() })

export type GetAllWorkflowsResponseSchema = typeof GetAllWorkflowsResponseSchema.infer

export const WorkspaceSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  owner: 'string',
})

export type WorkspaceSchema = typeof WorkspaceSchema.infer

export const GetAllWorkspacesResponseSchema = type({ list: type(WorkspaceSchema).array() })

export type GetAllWorkspacesResponseSchema = typeof GetAllWorkspacesResponseSchema.infer

export const KeyValuePairSchema = type({ key: 'string', value: 'string' })

export type KeyValuePairSchema = typeof KeyValuePairSchema.infer

export const SendRequestSchema = type({
  from: 'string',
  'html?': 'string',
  subject: 'string',
  'text?': 'string',
  to: 'string',
})

export type SendRequestSchema = typeof SendRequestSchema.infer

export const SetWorkflowRequestSchema = type({
  'id?': 'string',
  'pairs?': type(KeyValuePairSchema).array(),
})

export type SetWorkflowRequestSchema = typeof SetWorkflowRequestSchema.infer

export const UpdateKeyRequestSchema = type({ name: 'string', read: 'boolean', write: 'boolean' })

export type UpdateKeyRequestSchema = typeof UpdateKeyRequestSchema.infer

export const UpdateUserRequestSchema = type({ displayName: 'string' })

export type UpdateUserRequestSchema = typeof UpdateUserRequestSchema.infer

export const UserSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  displayName: 'string',
  email: 'string',
  id: 'string',
  'photoURL?': 'string',
})

export type UserSchema = typeof UserSchema.infer

export const VerifyEmailRequestSchema = type({ code: 'string', email: 'string' })

export type VerifyEmailRequestSchema = typeof VerifyEmailRequestSchema.infer

export const VerifySmsRequestSchema = type({ code: 'string', sms: 'string' })

export type VerifySmsRequestSchema = typeof VerifySmsRequestSchema.infer
