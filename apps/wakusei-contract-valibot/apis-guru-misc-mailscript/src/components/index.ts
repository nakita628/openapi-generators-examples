import * as v from 'valibot'

export const ActionCombineSchema = v.pipe(
  v.looseObject({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.string(),
    id: v.string(),
    list: v.optional(v.array(v.string())),
    name: v.string(),
    owner: v.string(),
  }),
  v.check((input) => ['output', 'config'].every((key) => key in input)),
)

export type ActionCombineSchema = v.InferOutput<typeof ActionCombineSchema>

export const ActionSendSchema = v.object({
  config: v.object({
    html: v.optional(v.string()),
    subject: v.string(),
    text: v.optional(v.string()),
    type: v.string(),
  }),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: v.string(),
  id: v.string(),
  name: v.string(),
  output: v.string(),
  owner: v.string(),
})

export type ActionSendSchema = v.InferOutput<typeof ActionSendSchema>

export const AddActionAliasRequestSchema = v.object({
  config: v.partial(v.object({ alias: v.string(), type: v.literal('alias') })),
  name: v.string(),
  type: v.literal('mailscript-email'),
})

export type AddActionAliasRequestSchema = v.InferOutput<typeof AddActionAliasRequestSchema>

export const AddActionCombineRequestSchema = v.object({
  list: v.array(v.string()),
  name: v.string(),
})

export type AddActionCombineRequestSchema = v.InferOutput<typeof AddActionCombineRequestSchema>

export const AddActionDaemonRequestSchema = v.object({
  config: v.object({ body: v.string(), daemon: v.optional(v.string()) }),
  name: v.string(),
  type: v.literal('daemon'),
})

export type AddActionDaemonRequestSchema = v.InferOutput<typeof AddActionDaemonRequestSchema>

export const AddActionForwardRequestSchema = v.object({
  config: v.object({
    forward: v.string(),
    from: v.string(),
    key: v.string(),
    type: v.literal('forward'),
  }),
  name: v.string(),
  type: v.literal('mailscript-email'),
})

export type AddActionForwardRequestSchema = v.InferOutput<typeof AddActionForwardRequestSchema>

export const AddActionReplyAllRequestSchema = v.object({
  config: v.object({
    from: v.string(),
    html: v.optional(v.string()),
    key: v.string(),
    text: v.optional(v.string()),
    type: v.literal('replyAll'),
  }),
  name: v.string(),
  type: v.literal('mailscript-email'),
})

export type AddActionReplyAllRequestSchema = v.InferOutput<typeof AddActionReplyAllRequestSchema>

export const AddActionReplyRequestSchema = v.object({
  config: v.object({
    from: v.string(),
    html: v.optional(v.string()),
    key: v.string(),
    text: v.optional(v.string()),
    type: v.literal('reply'),
  }),
  name: v.string(),
  type: v.literal('mailscript-email'),
})

export type AddActionReplyRequestSchema = v.InferOutput<typeof AddActionReplyRequestSchema>

export const AddActionResponseSchema = v.object({ id: v.string() })

export type AddActionResponseSchema = v.InferOutput<typeof AddActionResponseSchema>

export const AddActionSendRequestSchema = v.object({
  config: v.pipe(
    v.looseObject({
      from: v.string(),
      html: v.optional(v.string()),
      key: v.string(),
      subject: v.string(),
      text: v.optional(v.string()),
      to: v.optional(v.string()),
      type: v.optional(v.literal('send')),
    }),
    v.check((input) => ['send'].every((key) => key in input)),
  ),
  name: v.string(),
  type: v.literal('mailscript-email'),
})

export type AddActionSendRequestSchema = v.InferOutput<typeof AddActionSendRequestSchema>

export const AddActionSmsRequestSchema = v.object({
  config: v.object({ number: v.string(), text: v.string() }),
  name: v.string(),
  type: v.literal('sms'),
})

export type AddActionSmsRequestSchema = v.InferOutput<typeof AddActionSmsRequestSchema>

export const AddActionWebhookRequestSchema = v.object({
  config: v.object({
    body: v.string(),
    opts: v.object({ headers: v.object({}), method: v.picklist(['POST', 'GET', 'DELETE']) }),
    url: v.string(),
  }),
  name: v.string(),
  type: v.literal('webhook'),
})

export type AddActionWebhookRequestSchema = v.InferOutput<typeof AddActionWebhookRequestSchema>

export const AddAddressRequestSchema = v.object({ address: v.string() })

export type AddAddressRequestSchema = v.InferOutput<typeof AddAddressRequestSchema>

export const AddDomainRequestSchema = v.object({ domain: v.string() })

export type AddDomainRequestSchema = v.InferOutput<typeof AddDomainRequestSchema>

export const AddEmailVerificationRequestSchema = v.object({
  email: v.string(),
  type: v.literal('email'),
})

export type AddEmailVerificationRequestSchema = v.InferOutput<
  typeof AddEmailVerificationRequestSchema
>

export const AddKeyRequestSchema = v.object({
  name: v.string(),
  read: v.boolean(),
  write: v.boolean(),
})

export type AddKeyRequestSchema = v.InferOutput<typeof AddKeyRequestSchema>

export const AddKeyResponseSchema = v.partial(v.object({ id: v.string() }))

export type AddKeyResponseSchema = v.InferOutput<typeof AddKeyResponseSchema>

export const AddSmsVerificationRequestSchema = v.object({ sms: v.string(), type: v.literal('sms') })

export type AddSmsVerificationRequestSchema = v.InferOutput<typeof AddSmsVerificationRequestSchema>

export const CriteriaSchema = v.pipe(
  v.partial(
    v.looseObject({
      domain: v.string(),
      from: v.string(),
      hasAttachments: v.boolean(),
      hasTheWords: v.string(),
      sentTo: v.string(),
      subjectContains: v.string(),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type CriteriaSchema = v.InferOutput<typeof CriteriaSchema>

export const CriteriaOperandSchema = v.pipe(
  v.partial(v.looseObject({ and: v.array(v.string()), or: v.array(v.string()) })),
  v.check((input) => Object.keys(input).length >= 1),
)

export type CriteriaOperandSchema = v.InferOutput<typeof CriteriaOperandSchema>

export const AddTriggerRequestSchema = v.object({
  criteria: v.union([CriteriaSchema, CriteriaOperandSchema]),
  name: v.string(),
})

export type AddTriggerRequestSchema = v.InferOutput<typeof AddTriggerRequestSchema>

export const AddTriggerResponseSchema = v.object({ id: v.string() })

export type AddTriggerResponseSchema = v.InferOutput<typeof AddTriggerResponseSchema>

export const AddVerificationResponseSchema = v.object({ id: v.string() })

export type AddVerificationResponseSchema = v.InferOutput<typeof AddVerificationResponseSchema>

export const AddWorkflowRequestSchema = v.object({
  action: v.string(),
  active: v.optional(v.boolean()),
  input: v.string(),
  name: v.string(),
  trigger: v.optional(v.string()),
})

export type AddWorkflowRequestSchema = v.InferOutput<typeof AddWorkflowRequestSchema>

export const AddWorkspaceRequestSchema = v.object({ workspace: v.string() })

export type AddWorkspaceRequestSchema = v.InferOutput<typeof AddWorkspaceRequestSchema>

export const AddressSchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: v.string(),
  displayName: v.optional(v.string()),
  id: v.string(),
  owner: v.string(),
})

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const CheckDomainVerifySchema = v.object({ domain: v.string(), success: v.boolean() })

export type CheckDomainVerifySchema = v.InferOutput<typeof CheckDomainVerifySchema>

export const DomainResponseSchema = v.object({
  domain: v.string(),
  records: v.array(v.object({ name: v.string(), type: v.string(), value: v.string() })),
})

export type DomainResponseSchema = v.InferOutput<typeof DomainResponseSchema>

export const ErrorResponseSchema = v.object({ error: v.string() })

export type ErrorResponseSchema = v.InferOutput<typeof ErrorResponseSchema>

export const GetAllActionsResponseSchema = v.object({
  list: v.array(v.union([ActionSendSchema, ActionCombineSchema])),
})

export type GetAllActionsResponseSchema = v.InferOutput<typeof GetAllActionsResponseSchema>

export const GetAllAddressesResponseSchema = v.object({ list: v.array(v.union([AddressSchema])) })

export type GetAllAddressesResponseSchema = v.InferOutput<typeof GetAllAddressesResponseSchema>

export const GetAllDomainsResponseSchema = v.pipe(
  v.looseObject({ id: v.optional(v.array(v.string())) }),
  v.check((input) => ['list'].every((key) => key in input)),
)

export type GetAllDomainsResponseSchema = v.InferOutput<typeof GetAllDomainsResponseSchema>

export const MailscriptEmailInputSchema = v.object({
  address: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: v.string(),
  id: v.string(),
  name: v.string(),
  owner: v.string(),
  type: v.literal('mailescript-email'),
})

export type MailscriptEmailInputSchema = v.InferOutput<typeof MailscriptEmailInputSchema>

export const GetAllInputsResponseSchema = v.object({
  list: v.array(v.union([MailscriptEmailInputSchema])),
})

export type GetAllInputsResponseSchema = v.InferOutput<typeof GetAllInputsResponseSchema>

export const IntegrationSchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: v.string(),
  type: v.literal('google'),
})

export type IntegrationSchema = v.InferOutput<typeof IntegrationSchema>

export const GetAllIntegrationsResponseSchema = v.object({
  list: v.array(v.union([IntegrationSchema])),
})

export type GetAllIntegrationsResponseSchema = v.InferOutput<
  typeof GetAllIntegrationsResponseSchema
>

export const KeySchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: v.string(),
  id: v.string(),
  name: v.string(),
  read: v.boolean(),
  write: v.boolean(),
})

export type KeySchema = v.InferOutput<typeof KeySchema>

export const GetAllKeysResponseSchema = v.object({ list: v.array(v.union([KeySchema])) })

export type GetAllKeysResponseSchema = v.InferOutput<typeof GetAllKeysResponseSchema>

export const TriggerSchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: v.string(),
  criteria: CriteriaSchema,
  displayName: v.optional(v.string()),
  id: v.string(),
  name: v.string(),
  owner: v.string(),
})

export type TriggerSchema = v.InferOutput<typeof TriggerSchema>

export const GetAllTriggersResponseSchema = v.object({ list: v.array(v.union([TriggerSchema])) })

export type GetAllTriggersResponseSchema = v.InferOutput<typeof GetAllTriggersResponseSchema>

export const VerificationEmailSchema = v.partial(
  v.object({
    email: v.string(),
    id: v.string(),
    type: v.literal('email'),
    verified: v.boolean(),
    verifiedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    verifiedBy: v.string(),
  }),
)

export type VerificationEmailSchema = v.InferOutput<typeof VerificationEmailSchema>

export const VerificationSmsSchema = v.partial(
  v.object({
    id: v.string(),
    sms: v.string(),
    type: v.literal('sms'),
    verified: v.boolean(),
    verifiedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    verifiedBy: v.string(),
  }),
)

export type VerificationSmsSchema = v.InferOutput<typeof VerificationSmsSchema>

export const GetAllVerificationsResponseSchema = v.object({
  list: v.array(v.union([VerificationEmailSchema, VerificationSmsSchema])),
})

export type GetAllVerificationsResponseSchema = v.InferOutput<
  typeof GetAllVerificationsResponseSchema
>

export const WorkflowSchema = v.object({
  action: v.string(),
  active: v.optional(v.boolean()),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: v.string(),
  id: v.string(),
  input: v.string(),
  name: v.string(),
  owner: v.string(),
  trigger: v.string(),
})

export type WorkflowSchema = v.InferOutput<typeof WorkflowSchema>

export const GetAllWorkflowsResponseSchema = v.object({ list: v.array(v.union([WorkflowSchema])) })

export type GetAllWorkflowsResponseSchema = v.InferOutput<typeof GetAllWorkflowsResponseSchema>

export const WorkspaceSchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: v.string(),
  id: v.string(),
  owner: v.string(),
})

export type WorkspaceSchema = v.InferOutput<typeof WorkspaceSchema>

export const GetAllWorkspacesResponseSchema = v.object({
  list: v.array(v.union([WorkspaceSchema])),
})

export type GetAllWorkspacesResponseSchema = v.InferOutput<typeof GetAllWorkspacesResponseSchema>

export const KeyValuePairSchema = v.object({ key: v.string(), value: v.string() })

export type KeyValuePairSchema = v.InferOutput<typeof KeyValuePairSchema>

export const SendRequestSchema = v.object({
  from: v.string(),
  html: v.optional(v.string()),
  subject: v.string(),
  text: v.optional(v.string()),
  to: v.string(),
})

export type SendRequestSchema = v.InferOutput<typeof SendRequestSchema>

export const SetWorkflowRequestSchema = v.partial(
  v.object({ id: v.string(), pairs: v.array(v.union([KeyValuePairSchema])) }),
)

export type SetWorkflowRequestSchema = v.InferOutput<typeof SetWorkflowRequestSchema>

export const UpdateKeyRequestSchema = v.object({
  name: v.string(),
  read: v.boolean(),
  write: v.boolean(),
})

export type UpdateKeyRequestSchema = v.InferOutput<typeof UpdateKeyRequestSchema>

export const UpdateUserRequestSchema = v.object({ displayName: v.string() })

export type UpdateUserRequestSchema = v.InferOutput<typeof UpdateUserRequestSchema>

export const UserSchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  displayName: v.string(),
  email: v.string(),
  id: v.string(),
  photoURL: v.optional(v.string()),
})

export type UserSchema = v.InferOutput<typeof UserSchema>

export const VerifyEmailRequestSchema = v.object({ code: v.string(), email: v.string() })

export type VerifyEmailRequestSchema = v.InferOutput<typeof VerifyEmailRequestSchema>

export const VerifySmsRequestSchema = v.object({ code: v.string(), sms: v.string() })

export type VerifySmsRequestSchema = v.InferOutput<typeof VerifySmsRequestSchema>
