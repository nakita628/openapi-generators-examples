import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          eventTypeName: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(GETPublicEmailTemplateResponseSchema)),
          next: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URI to query the next page of data, e.g. '/notification-definitions?start=1&limit=10'. The start equals request's start+limit, and the limit equals the request's limit. If the current page is the last page, this value is null.",
              jsonSchemaExamples: ['/notification-definitions?start=1&limit=10'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsEmailTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(POSTPublicEmailTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(GETPublicEmailTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsEmailTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GETPublicEmailTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsEmailTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The status of the email template.' }),
          ),
          bccEmailAddress: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'Email bcc address.' }),
          ),
          ccEmailAddress: Schema.optionalKey(
            Schema.String.annotate({ description: 'Email cc address.' }),
          ),
          ccEmailType: Schema.Literals([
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
            .pipe(Schema.withDecodingDefault(Effect.succeed('SpecificEmails')))
            .annotate({
              description:
                "Email cc type.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, ccEmailType can be ALL values in enum. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not associated to Account, ccEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, ccEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.",
            }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The description of the email template.' }),
          ),
          emailBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The email body. You can add merge fields in the email object using angle brackets. \nUser can also embed html tags if 'isHtml' is true.",
            }),
          ),
          emailSubject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email subject. You can add merge fields in the email subject using angle brackets.',
            }),
          ),
          encodingType: Schema.optionalKey(
            Schema.Literals(['UTF8', 'Shift_JIS', 'ISO_2022_JP', 'EUC_JP', 'X_SJIS_0213']).annotate(
              { description: 'The endcode type of the email body.' },
            ),
          ),
          fromEmailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If fromEmailType is SpecificEmail, this field is required',
            }),
          ),
          fromEmailType: Schema.optionalKey(
            Schema.Literals(['TenantEmail', 'SpecificEmail']).annotate({
              description: 'The type of fromEmail.',
            }),
          ),
          fromName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of email sender.' }),
          ),
          isHtml: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies whether the style of email body is HTML.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the email template.' }),
          ),
          replyToEmailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If replyToEmailType is SpecificEmail, this field is required.',
            }),
          ),
          replyToEmailType: Schema.optionalKey(
            Schema.Literals(['TenantEmail', 'SpecificEmail']).annotate({
              description: 'The type of the reply email.',
            }),
          ),
          toEmailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If toEmailType is SpecificEmail, this field is required.',
            }),
          ),
          toEmailType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "Email receive type.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, toEmailType can be ALL values in enum. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not associated to Account, toEmailType MUST be TenantAdmin, RunOwner or SpecificEmail. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, toEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GETPublicEmailTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsEmailTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsHistoryTasksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          profileId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          eventTypeName: Schema.optionalKey(Schema.String),
          emailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(GETPublicNotificationDefinitionResponseSchema)),
          next: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URI to query the next page of data, e.g. '/notification-definitions?start=1&limit=10'. The start equals request's start+limit, and the limit equals the request's limit. If the current page is the last page, this value is null.",
              jsonSchemaExamples: ['/notification-definitions?start=1&limit=10'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsNotificationDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(POSTPublicNotificationDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(GETPublicNotificationDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationDefinitionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GETPublicNotificationDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsNotificationDefinitionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'The status of the notification definition. The default value is true.',
          }),
          callout: Schema.StructWithRest(
            Schema.Struct({
              active: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({ description: 'The status of the callout. The default is true.' }),
              calloutAuth: Schema.optionalKey(CalloutAuthSchema),
              calloutBaseurl: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length >= 10, {
                  expected: 'a string of at least 10 characters',
                }),
              ).annotate({
                description: "The callout URL. It must start with 'https://'",
                jsonSchemaExamples: ['https://***'],
              }),
              calloutParams: Schema.optionalKey(CalloutMergeFieldsSchema),
              calloutRetry: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({
                description:
                  'Specified whether to retry the callout when the callout fails. The default is true.',
              }),
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'Description for the callout.' }),
              ),
              httpMethod: Schema.Literals(['GET', 'PUT', 'POST', 'DELETE']).annotate({
                description: 'The HTTP method of the callout.',
                jsonSchemaExamples: ['POST'],
              }),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'The name of the created callout.' }),
              requiredAuth: Schema.Boolean.annotate({
                description: 'Specifies whether the callout requires auth.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(Schema.makeFilter((input) => ['eventTypeName'].every((key) => key in input))),
          calloutActive: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'The status of the callout action. The default value is false.',
          }),
          communicationProfileId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "The profile that notification definition belongs to. If you want to\nupdate the notification to a system notification, you should pass\n'SystemNotification'. '\n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, comunicationProfileId can be 'SystemNotification'/Empty/UUID. \n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not  associated to Account, comunicationProfileId can be 'SystemNotification'/Empty. \n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, comunicationProfileId can be 'SystemNotification'/Empty.\n",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The description of the notification definition.' }),
          ),
          emailActive: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'The status of the email action. The default is false.' }),
          emailTemplateId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The ID of the email template. If emailActive is updated from\nfalse to true, an email template is required, and the EventType of\nthe email template MUST be the same as the EventType of the notification definition.\n',
            }),
          ),
          filterRule: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                condition: Schema.String.annotate({
                  description:
                    "The filter rule conditions, written in [JEXL](http://commons.apache.org/proper/commons-jexl/).\nThe rule might contain event context merge fields and data source merge fields. Data source merge fields must be from [the base object of the event or from the joined objects of the base object](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL#Data_Sources_and_Objects). Notifications with invalid merge fields will fail to evaluate, thus will not be invoked. For example, to trigger an event when an invoice is posted with the amount over 1000, you would define the following condition on the `Invoice` object:\n\n```changeType == 'UPDATE' && Invoice.Status == 'Posted' && Invoice.Status_old != 'Posted' && Invoice.Amount > 1000```\n\nThere are conventions and keywords you need to be aware of. For example:\n\n* `changeType` is a keyword to specify what kind of change happened to the object. Allowed values are `INSERT`, `UPDATE` or `DELETE`.\n\n* `Invoice.Status` refers to field `Status` of the Zuora object `Invoice`.\n\n* A variable with the `_old` suffix means it’s a previous value of the corresponding object field. The \"_old\" fields are only available on the base objects.\n",
                  jsonSchemaExamples: [
                    'Account.Balance >= _VIP_BALANCE_AMOUNT && Account.Status == _ACCOUNT_STATUS',
                  ],
                }),
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'The description of the filter rule.' }),
                ),
                parameters: FilterRuleParameterDefinitionsSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(Schema.makeFilter((input) => ['eventTypeName'].every((key) => key in input)))
              .annotate({ description: '' }),
          ),
          filterRuleParams: Schema.optionalKey(FilterRuleParameterValuesSchema),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The name of the notification definition, which is unique in the profile.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GETPublicNotificationDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsNotificationDefinitionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
