import * as z from 'zod'

export const ActionCombineSchema = z
  .looseObject({
    createdAt: z.iso.datetime({ offset: true }),
    createdBy: z.string(),
    id: z.string(),
    list: z.array(z.string()).exactOptional(),
    name: z.string(),
    owner: z.string(),
  })
  .refine((val) => ['output', 'config'].every((key) => key in val))

export type ActionCombineSchema = z.infer<typeof ActionCombineSchema>

export const ActionSendSchema = z.object({
  config: z.object({
    html: z.string().exactOptional(),
    subject: z.string(),
    text: z.string().exactOptional(),
    type: z.string(),
  }),
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  name: z.string(),
  output: z.string(),
  owner: z.string(),
})

export type ActionSendSchema = z.infer<typeof ActionSendSchema>

export const AddActionAliasRequestSchema = z.object({
  config: z.object({ alias: z.string().exactOptional(), type: z.literal('alias').exactOptional() }),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionAliasRequestSchema = z.infer<typeof AddActionAliasRequestSchema>

export const AddActionCombineRequestSchema = z.object({
  list: z.array(z.string()),
  name: z.string(),
})

export type AddActionCombineRequestSchema = z.infer<typeof AddActionCombineRequestSchema>

export const AddActionDaemonRequestSchema = z.object({
  config: z.object({ body: z.string(), daemon: z.string().exactOptional() }),
  name: z.string(),
  type: z.literal('daemon'),
})

export type AddActionDaemonRequestSchema = z.infer<typeof AddActionDaemonRequestSchema>

export const AddActionForwardRequestSchema = z.object({
  config: z.object({
    forward: z.string(),
    from: z.string(),
    key: z.string(),
    type: z.literal('forward'),
  }),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionForwardRequestSchema = z.infer<typeof AddActionForwardRequestSchema>

export const AddActionReplyAllRequestSchema = z.object({
  config: z.object({
    from: z.string(),
    html: z.string().exactOptional(),
    key: z.string(),
    text: z.string().exactOptional(),
    type: z.literal('replyAll'),
  }),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionReplyAllRequestSchema = z.infer<typeof AddActionReplyAllRequestSchema>

export const AddActionReplyRequestSchema = z.object({
  config: z.object({
    from: z.string(),
    html: z.string().exactOptional(),
    key: z.string(),
    text: z.string().exactOptional(),
    type: z.literal('reply'),
  }),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionReplyRequestSchema = z.infer<typeof AddActionReplyRequestSchema>

export const AddActionResponseSchema = z.object({ id: z.string() })

export type AddActionResponseSchema = z.infer<typeof AddActionResponseSchema>

export const AddActionSendRequestSchema = z.object({
  config: z
    .looseObject({
      from: z.string(),
      html: z.string().exactOptional(),
      key: z.string(),
      subject: z.string(),
      text: z.string().exactOptional(),
      to: z.string().exactOptional(),
      type: z.literal('send').exactOptional(),
    })
    .refine((val) => ['send'].every((key) => key in val)),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionSendRequestSchema = z.infer<typeof AddActionSendRequestSchema>

export const AddActionSmsRequestSchema = z.object({
  config: z.object({ number: z.string(), text: z.string() }),
  name: z.string(),
  type: z.literal('sms'),
})

export type AddActionSmsRequestSchema = z.infer<typeof AddActionSmsRequestSchema>

export const AddActionWebhookRequestSchema = z.object({
  config: z.object({
    body: z.string(),
    opts: z.object({ headers: z.object({}), method: z.enum(['POST', 'GET', 'DELETE']) }),
    url: z.string(),
  }),
  name: z.string(),
  type: z.literal('webhook'),
})

export type AddActionWebhookRequestSchema = z.infer<typeof AddActionWebhookRequestSchema>

export const AddAddressRequestSchema = z.object({ address: z.string() })

export type AddAddressRequestSchema = z.infer<typeof AddAddressRequestSchema>

export const AddDomainRequestSchema = z.object({ domain: z.string() })

export type AddDomainRequestSchema = z.infer<typeof AddDomainRequestSchema>

export const AddEmailVerificationRequestSchema = z.object({
  email: z.string(),
  type: z.literal('email'),
})

export type AddEmailVerificationRequestSchema = z.infer<typeof AddEmailVerificationRequestSchema>

export const AddKeyRequestSchema = z.object({
  name: z.string(),
  read: z.boolean(),
  write: z.boolean(),
})

export type AddKeyRequestSchema = z.infer<typeof AddKeyRequestSchema>

export const AddKeyResponseSchema = z.object({ id: z.string().exactOptional() })

export type AddKeyResponseSchema = z.infer<typeof AddKeyResponseSchema>

export const AddSmsVerificationRequestSchema = z.object({ sms: z.string(), type: z.literal('sms') })

export type AddSmsVerificationRequestSchema = z.infer<typeof AddSmsVerificationRequestSchema>

export const CriteriaSchema = z
  .looseObject({
    domain: z.string().exactOptional(),
    from: z.string().exactOptional(),
    hasAttachments: z.boolean().exactOptional(),
    hasTheWords: z.string().exactOptional(),
    sentTo: z.string().exactOptional(),
    subjectContains: z.string().exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type CriteriaSchema = z.infer<typeof CriteriaSchema>

export const CriteriaOperandSchema = z
  .looseObject({
    and: z.array(z.string()).exactOptional(),
    or: z.array(z.string()).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type CriteriaOperandSchema = z.infer<typeof CriteriaOperandSchema>

export const AddTriggerRequestSchema = z.object({
  criteria: z.xor([CriteriaSchema, CriteriaOperandSchema]),
  name: z.string(),
})

export type AddTriggerRequestSchema = z.infer<typeof AddTriggerRequestSchema>

export const AddTriggerResponseSchema = z.object({ id: z.string() })

export type AddTriggerResponseSchema = z.infer<typeof AddTriggerResponseSchema>

export const AddVerificationResponseSchema = z.object({ id: z.string() })

export type AddVerificationResponseSchema = z.infer<typeof AddVerificationResponseSchema>

export const AddWorkflowRequestSchema = z.object({
  action: z.string(),
  active: z.boolean().exactOptional(),
  input: z.string(),
  name: z.string(),
  trigger: z.string().exactOptional(),
})

export type AddWorkflowRequestSchema = z.infer<typeof AddWorkflowRequestSchema>

export const AddWorkspaceRequestSchema = z.object({ workspace: z.string() })

export type AddWorkspaceRequestSchema = z.infer<typeof AddWorkspaceRequestSchema>

export const AddressSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  displayName: z.string().exactOptional(),
  id: z.string(),
  owner: z.string(),
})

export type AddressSchema = z.infer<typeof AddressSchema>

export const CheckDomainVerifySchema = z.object({ domain: z.string(), success: z.boolean() })

export type CheckDomainVerifySchema = z.infer<typeof CheckDomainVerifySchema>

export const DomainResponseSchema = z.object({
  domain: z.string(),
  records: z.array(z.object({ name: z.string(), type: z.string(), value: z.string() })),
})

export type DomainResponseSchema = z.infer<typeof DomainResponseSchema>

export const ErrorResponseSchema = z.object({ error: z.string() })

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>

export const GetAllActionsResponseSchema = z.object({
  list: z.array(z.xor([ActionSendSchema, ActionCombineSchema])),
})

export type GetAllActionsResponseSchema = z.infer<typeof GetAllActionsResponseSchema>

export const GetAllAddressesResponseSchema = z.object({ list: z.array(z.xor([AddressSchema])) })

export type GetAllAddressesResponseSchema = z.infer<typeof GetAllAddressesResponseSchema>

export const GetAllDomainsResponseSchema = z
  .looseObject({ id: z.array(z.string()).exactOptional() })
  .refine((val) => ['list'].every((key) => key in val))

export type GetAllDomainsResponseSchema = z.infer<typeof GetAllDomainsResponseSchema>

export const MailscriptEmailInputSchema = z.object({
  address: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  name: z.string(),
  owner: z.string(),
  type: z.literal('mailescript-email'),
})

export type MailscriptEmailInputSchema = z.infer<typeof MailscriptEmailInputSchema>

export const GetAllInputsResponseSchema = z.object({
  list: z.array(z.xor([MailscriptEmailInputSchema])),
})

export type GetAllInputsResponseSchema = z.infer<typeof GetAllInputsResponseSchema>

export const IntegrationSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  id: z.string(),
  type: z.literal('google'),
})

export type IntegrationSchema = z.infer<typeof IntegrationSchema>

export const GetAllIntegrationsResponseSchema = z.object({
  list: z.array(z.xor([IntegrationSchema])),
})

export type GetAllIntegrationsResponseSchema = z.infer<typeof GetAllIntegrationsResponseSchema>

export const KeySchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  name: z.string(),
  read: z.boolean(),
  write: z.boolean(),
})

export type KeySchema = z.infer<typeof KeySchema>

export const GetAllKeysResponseSchema = z.object({ list: z.array(z.xor([KeySchema])) })

export type GetAllKeysResponseSchema = z.infer<typeof GetAllKeysResponseSchema>

export const TriggerSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  criteria: CriteriaSchema,
  displayName: z.string().exactOptional(),
  id: z.string(),
  name: z.string(),
  owner: z.string(),
})

export type TriggerSchema = z.infer<typeof TriggerSchema>

export const GetAllTriggersResponseSchema = z.object({ list: z.array(z.xor([TriggerSchema])) })

export type GetAllTriggersResponseSchema = z.infer<typeof GetAllTriggersResponseSchema>

export const VerificationEmailSchema = z.object({
  email: z.string().exactOptional(),
  id: z.string().exactOptional(),
  type: z.literal('email').exactOptional(),
  verified: z.boolean().exactOptional(),
  verifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  verifiedBy: z.string().exactOptional(),
})

export type VerificationEmailSchema = z.infer<typeof VerificationEmailSchema>

export const VerificationSmsSchema = z.object({
  id: z.string().exactOptional(),
  sms: z.string().exactOptional(),
  type: z.literal('sms').exactOptional(),
  verified: z.boolean().exactOptional(),
  verifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  verifiedBy: z.string().exactOptional(),
})

export type VerificationSmsSchema = z.infer<typeof VerificationSmsSchema>

export const GetAllVerificationsResponseSchema = z.object({
  list: z.array(z.xor([VerificationEmailSchema, VerificationSmsSchema])),
})

export type GetAllVerificationsResponseSchema = z.infer<typeof GetAllVerificationsResponseSchema>

export const WorkflowSchema = z.object({
  action: z.string(),
  active: z.boolean().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  input: z.string(),
  name: z.string(),
  owner: z.string(),
  trigger: z.string(),
})

export type WorkflowSchema = z.infer<typeof WorkflowSchema>

export const GetAllWorkflowsResponseSchema = z.object({ list: z.array(z.xor([WorkflowSchema])) })

export type GetAllWorkflowsResponseSchema = z.infer<typeof GetAllWorkflowsResponseSchema>

export const WorkspaceSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  owner: z.string(),
})

export type WorkspaceSchema = z.infer<typeof WorkspaceSchema>

export const GetAllWorkspacesResponseSchema = z.object({ list: z.array(z.xor([WorkspaceSchema])) })

export type GetAllWorkspacesResponseSchema = z.infer<typeof GetAllWorkspacesResponseSchema>

export const KeyValuePairSchema = z.object({ key: z.string(), value: z.string() })

export type KeyValuePairSchema = z.infer<typeof KeyValuePairSchema>

export const SendRequestSchema = z.object({
  from: z.string(),
  html: z.string().exactOptional(),
  subject: z.string(),
  text: z.string().exactOptional(),
  to: z.string(),
})

export type SendRequestSchema = z.infer<typeof SendRequestSchema>

export const SetWorkflowRequestSchema = z.object({
  id: z.string().exactOptional(),
  pairs: z.array(z.xor([KeyValuePairSchema])).exactOptional(),
})

export type SetWorkflowRequestSchema = z.infer<typeof SetWorkflowRequestSchema>

export const UpdateKeyRequestSchema = z.object({
  name: z.string(),
  read: z.boolean(),
  write: z.boolean(),
})

export type UpdateKeyRequestSchema = z.infer<typeof UpdateKeyRequestSchema>

export const UpdateUserRequestSchema = z.object({ displayName: z.string() })

export type UpdateUserRequestSchema = z.infer<typeof UpdateUserRequestSchema>

export const UserSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  displayName: z.string(),
  email: z.string(),
  id: z.string(),
  photoURL: z.string().exactOptional(),
})

export type UserSchema = z.infer<typeof UserSchema>

export const VerifyEmailRequestSchema = z.object({ code: z.string(), email: z.string() })

export type VerifyEmailRequestSchema = z.infer<typeof VerifyEmailRequestSchema>

export const VerifySmsRequestSchema = z.object({ code: z.string(), sms: z.string() })

export type VerifySmsRequestSchema = z.infer<typeof VerifySmsRequestSchema>
