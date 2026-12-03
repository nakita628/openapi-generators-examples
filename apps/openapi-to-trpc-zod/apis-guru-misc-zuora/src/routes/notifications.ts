import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CalloutAuthSchema,
  CalloutMergeFieldsSchema,
  FilterRuleParameterDefinitionsSchema,
  FilterRuleParameterValuesSchema,
  GETPublicEmailTemplateResponseSchema,
  GETPublicNotificationDefinitionResponseSchema,
  POSTPublicEmailTemplateRequestSchema,
  POSTPublicNotificationDefinitionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotificationsEmailTemplates: t.procedure
    .input(
      z.object({
        start: z.int32().default(1).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        eventTypeName: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(GETPublicEmailTemplateResponseSchema).exactOptional(),
        next: z
          .string()
          .meta({
            description:
              "The URI to query the next page of data, e.g. '/notification-definitions?start=1&limit=10'. The start equals request's start+limit, and the limit equals the request's limit. If the current page is the last page, this value is null.",
            examples: ['/notification-definitions?start=1&limit=10'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsEmailTemplates: t.procedure
    .input(POSTPublicEmailTemplateRequestSchema)
    .output(GETPublicEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsEmailTemplatesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GETPublicEmailTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsEmailTemplatesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        active: z
          .boolean()
          .meta({ description: 'The status of the email template.' })
          .exactOptional(),
        bccEmailAddress: z.email().meta({ description: 'Email bcc address.' }).exactOptional(),
        ccEmailAddress: z.string().meta({ description: 'Email cc address.' }).exactOptional(),
        ccEmailType: z
          .enum([
            'BillToContact',
            'SoldToContact',
            'SpecificEmails',
            'TenantAdmin',
            'BillToAndSoldToContacts',
            'RunOwner',
            'AllContacts',
            'InvoiceOwnerBillToContact',
            'InvoiceOwnerSoldToContact',
            'InvoiceOwnerBillToAndSoldToContacts',
            'InvoiceOwnerAllContacts',
          ])
          .default('SpecificEmails')
          .meta({
            description:
              "Email cc type.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, ccEmailType can be ALL values in enum. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not associated to Account, ccEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, ccEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.",
          })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'The description of the email template.' })
          .exactOptional(),
        emailBody: z
          .string()
          .meta({
            description:
              "The email body. You can add merge fields in the email object using angle brackets. \nUser can also embed html tags if 'isHtml' is true.",
          })
          .exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The email subject. You can add merge fields in the email subject using angle brackets.',
          })
          .exactOptional(),
        encodingType: z
          .enum(['UTF8', 'Shift_JIS', 'ISO_2022_JP', 'EUC_JP', 'X_SJIS_0213'])
          .meta({ description: 'The endcode type of the email body.' })
          .exactOptional(),
        fromEmailAddress: z
          .string()
          .meta({ description: 'If fromEmailType is SpecificEmail, this field is required' })
          .exactOptional(),
        fromEmailType: z
          .enum(['TenantEmail', 'SpecificEmail'])
          .meta({ description: 'The type of fromEmail.' })
          .exactOptional(),
        fromName: z.string().meta({ description: 'The name of email sender.' }).exactOptional(),
        isHtml: z
          .boolean()
          .meta({ description: 'Specifies whether the style of email body is HTML.' })
          .exactOptional(),
        name: z
          .string()
          .max(255)
          .meta({ description: 'The name of the email template.' })
          .exactOptional(),
        replyToEmailAddress: z
          .string()
          .meta({ description: 'If replyToEmailType is SpecificEmail, this field is required.' })
          .exactOptional(),
        replyToEmailType: z
          .enum(['TenantEmail', 'SpecificEmail'])
          .meta({ description: 'The type of the reply email.' })
          .exactOptional(),
        toEmailAddress: z
          .string()
          .meta({ description: 'If toEmailType is SpecificEmail, this field is required.' })
          .exactOptional(),
        toEmailType: z
          .enum([
            'BillToContact',
            'SoldToContact',
            'SpecificEmails',
            'TenantAdmin',
            'BillToAndSoldToContacts',
            'RunOwner',
            'AllContacts',
            'InvoiceOwnerBillToContact',
            'InvoiceOwnerSoldToContact',
            'InvoiceOwnerBillToAndSoldToContacts',
            'InvoiceOwnerAllContacts',
          ])
          .meta({
            description:
              "Email receive type.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, toEmailType can be ALL values in enum. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not associated to Account, toEmailType MUST be TenantAdmin, RunOwner or SpecificEmail. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, toEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.",
          })
          .exactOptional(),
      }),
    )
    .output(GETPublicEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsEmailTemplatesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsHistory: t.procedure.input(z.object({ accountId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsHistoryTasksId: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsNotificationDefinitions: t.procedure
    .input(
      z.object({
        start: z.int32().default(1).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        profileId: z.uuid().exactOptional(),
        eventTypeName: z.string().exactOptional(),
        emailTemplateId: z.uuid().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(GETPublicNotificationDefinitionResponseSchema).exactOptional(),
        next: z
          .string()
          .meta({
            description:
              "The URI to query the next page of data, e.g. '/notification-definitions?start=1&limit=10'. The start equals request's start+limit, and the limit equals the request's limit. If the current page is the last page, this value is null.",
            examples: ['/notification-definitions?start=1&limit=10'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsNotificationDefinitions: t.procedure
    .input(POSTPublicNotificationDefinitionRequestSchema)
    .output(GETPublicNotificationDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationDefinitionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GETPublicNotificationDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsNotificationDefinitionsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        active: z
          .boolean()
          .default(true)
          .meta({
            description: 'The status of the notification definition. The default value is true.',
          })
          .exactOptional(),
        callout: z
          .looseObject({
            active: z
              .boolean()
              .default(true)
              .meta({ description: 'The status of the callout. The default is true.' })
              .exactOptional(),
            calloutAuth: CalloutAuthSchema.exactOptional(),
            calloutBaseurl: z
              .url()
              .min(10)
              .meta({
                description: "The callout URL. It must start with 'https://'",
                examples: ['https://***'],
              }),
            calloutParams: CalloutMergeFieldsSchema.exactOptional(),
            calloutRetry: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'Specified whether to retry the callout when the callout fails. The default is true.',
              })
              .exactOptional(),
            description: z
              .string()
              .max(255)
              .meta({ description: 'Description for the callout.' })
              .exactOptional(),
            httpMethod: z
              .enum(['GET', 'PUT', 'POST', 'DELETE'])
              .meta({ description: 'The HTTP method of the callout.', examples: ['POST'] }),
            name: z.string().max(255).meta({ description: 'The name of the created callout.' }),
            requiredAuth: z
              .boolean()
              .meta({ description: 'Specifies whether the callout requires auth.' }),
          })
          .refine((val) => ['eventTypeName'].every((key) => key in val))
          .exactOptional(),
        calloutActive: z
          .boolean()
          .default(false)
          .meta({ description: 'The status of the callout action. The default value is false.' })
          .exactOptional(),
        communicationProfileId: z
          .uuid()
          .meta({
            description:
              "The profile that notification definition belongs to. If you want to\nupdate the notification to a system notification, you should pass\n'SystemNotification'. '\n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, comunicationProfileId can be 'SystemNotification'/Empty/UUID. \n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not  associated to Account, comunicationProfileId can be 'SystemNotification'/Empty. \n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, comunicationProfileId can be 'SystemNotification'/Empty.\n",
          })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'The description of the notification definition.' })
          .exactOptional(),
        emailActive: z
          .boolean()
          .default(false)
          .meta({ description: 'The status of the email action. The default is false.' })
          .exactOptional(),
        emailTemplateId: z
          .uuid()
          .meta({
            description:
              'The ID of the email template. If emailActive is updated from\nfalse to true, an email template is required, and the EventType of\nthe email template MUST be the same as the EventType of the notification definition.\n',
          })
          .exactOptional(),
        filterRule: z
          .looseObject({
            condition: z
              .string()
              .meta({
                description:
                  "The filter rule conditions, written in [JEXL](http://commons.apache.org/proper/commons-jexl/).\nThe rule might contain event context merge fields and data source merge fields. Data source merge fields must be from [the base object of the event or from the joined objects of the base object](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL#Data_Sources_and_Objects). Notifications with invalid merge fields will fail to evaluate, thus will not be invoked. For example, to trigger an event when an invoice is posted with the amount over 1000, you would define the following condition on the `Invoice` object:\n\n```changeType == 'UPDATE' && Invoice.Status == 'Posted' && Invoice.Status_old != 'Posted' && Invoice.Amount > 1000```\n\nThere are conventions and keywords you need to be aware of. For example:\n\n* `changeType` is a keyword to specify what kind of change happened to the object. Allowed values are `INSERT`, `UPDATE` or `DELETE`.\n\n* `Invoice.Status` refers to field `Status` of the Zuora object `Invoice`.\n\n* A variable with the `_old` suffix means it’s a previous value of the corresponding object field. The \"_old\" fields are only available on the base objects.\n",
                examples: [
                  'Account.Balance >= _VIP_BALANCE_AMOUNT && Account.Status == _ACCOUNT_STATUS',
                ],
              }),
            description: z
              .string()
              .max(255)
              .meta({ description: 'The description of the filter rule.' })
              .exactOptional(),
            parameters: FilterRuleParameterDefinitionsSchema,
          })
          .refine((val) => ['eventTypeName'].every((key) => key in val))
          .meta({ description: '' })
          .exactOptional(),
        filterRuleParams: FilterRuleParameterValuesSchema.exactOptional(),
        name: z
          .string()
          .max(255)
          .meta({
            description: 'The name of the notification definition, which is unique in the profile.',
          })
          .exactOptional(),
      }),
    )
    .output(GETPublicNotificationDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsNotificationDefinitionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
