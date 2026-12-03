import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          20,
        ),
        eventTypeName: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(GETPublicEmailTemplateResponseSchema),
          next: v.pipe(
            v.string(),
            v.description(
              "The URI to query the next page of data, e.g. '/notification-definitions?start=1&limit=10'. The start equals request's start+limit, and the limit equals the request's limit. If the current page is the last page, this value is null.",
            ),
            v.metadata({ examples: ['/notification-definitions?start=1&limit=10'] }),
          ),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GETPublicEmailTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsEmailTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        active: v.optional(v.pipe(v.boolean(), v.description('The status of the email template.'))),
        bccEmailAddress: v.optional(
          v.pipe(v.pipe(v.string(), v.email()), v.description('Email bcc address.')),
        ),
        ccEmailAddress: v.optional(v.pipe(v.string(), v.description('Email cc address.'))),
        ccEmailType: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'SpecificEmails',
          ),
          v.description(
            "Email cc type.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, ccEmailType can be ALL values in enum. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not associated to Account, ccEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, ccEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.",
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The description of the email template.'),
          ),
        ),
        emailBody: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The email body. You can add merge fields in the email object using angle brackets. \nUser can also embed html tags if 'isHtml' is true.",
            ),
          ),
        ),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email subject. You can add merge fields in the email subject using angle brackets.',
            ),
          ),
        ),
        encodingType: v.optional(
          v.pipe(
            v.picklist(['UTF8', 'Shift_JIS', 'ISO_2022_JP', 'EUC_JP', 'X_SJIS_0213']),
            v.description('The endcode type of the email body.'),
          ),
        ),
        fromEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description('If fromEmailType is SpecificEmail, this field is required'),
          ),
        ),
        fromEmailType: v.optional(
          v.pipe(
            v.picklist(['TenantEmail', 'SpecificEmail']),
            v.description('The type of fromEmail.'),
          ),
        ),
        fromName: v.optional(v.pipe(v.string(), v.description('The name of email sender.'))),
        isHtml: v.optional(
          v.pipe(v.boolean(), v.description('Specifies whether the style of email body is HTML.')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The name of the email template.'),
          ),
        ),
        replyToEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description('If replyToEmailType is SpecificEmail, this field is required.'),
          ),
        ),
        replyToEmailType: v.optional(
          v.pipe(
            v.picklist(['TenantEmail', 'SpecificEmail']),
            v.description('The type of the reply email.'),
          ),
        ),
        toEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description('If toEmailType is SpecificEmail, this field is required.'),
          ),
        ),
        toEmailType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "Email receive type.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, toEmailType can be ALL values in enum. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not associated to Account, toEmailType MUST be TenantAdmin, RunOwner or SpecificEmail. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, toEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.",
            ),
          ),
        ),
      }),
    )
    .output(GETPublicEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsEmailTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsHistory: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsHistoryTasksId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationDefinitions: t.procedure
    .input(
      v.object({
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          20,
        ),
        profileId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventTypeName: v.optional(v.string()),
        emailTemplateId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(GETPublicNotificationDefinitionResponseSchema),
          next: v.pipe(
            v.string(),
            v.description(
              "The URI to query the next page of data, e.g. '/notification-definitions?start=1&limit=10'. The start equals request's start+limit, and the limit equals the request's limit. If the current page is the last page, this value is null.",
            ),
            v.metadata({ examples: ['/notification-definitions?start=1&limit=10'] }),
          ),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GETPublicNotificationDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsNotificationDefinitionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        active: v.pipe(
          v.optional(v.boolean(), true),
          v.description('The status of the notification definition. The default value is true.'),
        ),
        callout: v.optional(
          v.pipe(
            v.looseObject({
              active: v.pipe(
                v.optional(v.boolean(), true),
                v.description('The status of the callout. The default is true.'),
              ),
              calloutAuth: v.optional(CalloutAuthSchema),
              calloutBaseurl: v.pipe(
                v.pipe(v.string(), v.url(), v.minCodePoints(10)),
                v.description("The callout URL. It must start with 'https://'"),
                v.metadata({ examples: ['https://***'] }),
              ),
              calloutParams: v.optional(CalloutMergeFieldsSchema),
              calloutRetry: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Specified whether to retry the callout when the callout fails. The default is true.',
                ),
              ),
              description: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description('Description for the callout.'),
                ),
              ),
              httpMethod: v.pipe(
                v.picklist(['GET', 'PUT', 'POST', 'DELETE']),
                v.description('The HTTP method of the callout.'),
                v.metadata({ examples: ['POST'] }),
              ),
              name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description('The name of the created callout.'),
              ),
              requiredAuth: v.pipe(
                v.boolean(),
                v.description('Specifies whether the callout requires auth.'),
              ),
            }),
            v.check((input) => ['eventTypeName'].every((key) => key in input)),
          ),
        ),
        calloutActive: v.pipe(
          v.optional(v.boolean(), false),
          v.description('The status of the callout action. The default value is false.'),
        ),
        communicationProfileId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "The profile that notification definition belongs to. If you want to\nupdate the notification to a system notification, you should pass\n'SystemNotification'. '\n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, comunicationProfileId can be 'SystemNotification'/Empty/UUID. \n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not  associated to Account, comunicationProfileId can be 'SystemNotification'/Empty. \n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, comunicationProfileId can be 'SystemNotification'/Empty.\n",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The description of the notification definition.'),
          ),
        ),
        emailActive: v.pipe(
          v.optional(v.boolean(), false),
          v.description('The status of the email action. The default is false.'),
        ),
        emailTemplateId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The ID of the email template. If emailActive is updated from\nfalse to true, an email template is required, and the EventType of\nthe email template MUST be the same as the EventType of the notification definition.\n',
            ),
          ),
        ),
        filterRule: v.optional(
          v.pipe(
            v.pipe(
              v.looseObject({
                condition: v.pipe(
                  v.string(),
                  v.description(
                    "The filter rule conditions, written in [JEXL](http://commons.apache.org/proper/commons-jexl/).\nThe rule might contain event context merge fields and data source merge fields. Data source merge fields must be from [the base object of the event or from the joined objects of the base object](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL#Data_Sources_and_Objects). Notifications with invalid merge fields will fail to evaluate, thus will not be invoked. For example, to trigger an event when an invoice is posted with the amount over 1000, you would define the following condition on the `Invoice` object:\n\n```changeType == 'UPDATE' && Invoice.Status == 'Posted' && Invoice.Status_old != 'Posted' && Invoice.Amount > 1000```\n\nThere are conventions and keywords you need to be aware of. For example:\n\n* `changeType` is a keyword to specify what kind of change happened to the object. Allowed values are `INSERT`, `UPDATE` or `DELETE`.\n\n* `Invoice.Status` refers to field `Status` of the Zuora object `Invoice`.\n\n* A variable with the `_old` suffix means it’s a previous value of the corresponding object field. The \"_old\" fields are only available on the base objects.\n",
                  ),
                  v.metadata({
                    examples: [
                      'Account.Balance >= _VIP_BALANCE_AMOUNT && Account.Status == _ACCOUNT_STATUS',
                    ],
                  }),
                ),
                description: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.description('The description of the filter rule.'),
                  ),
                ),
                parameters: FilterRuleParameterDefinitionsSchema,
              }),
              v.check((input) => ['eventTypeName'].every((key) => key in input)),
            ),
            v.description(''),
          ),
        ),
        filterRuleParams: v.optional(FilterRuleParameterValuesSchema),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'The name of the notification definition, which is unique in the profile.',
            ),
          ),
        ),
      }),
    )
    .output(GETPublicNotificationDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsNotificationDefinitionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
