import { os } from '@orpc/server'
import * as v from 'valibot'

export const getEventsEventTriggers = os
  .route({
    method: 'GET',
    path: '/events/event-triggers',
    tags: ['Event Triggers'],
    summary: 'List event triggers',
  })
  .input(
    v.object({
      baseObject: v.optional(v.string()),
      eventTypeName: v.optional(v.string()),
      active: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEventTriggers = os
  .route({
    method: 'POST',
    path: '/events/event-triggers',
    tags: ['Event Triggers'],
    summary: 'Create an event trigger',
    description:
      "When you create an event trigger, you must specify the base object and define the trigger condition.\n\n### Specify the base object\nUse `baseObject` field to specify which object to define a trigger on. You can define an event trigger on any of the following objects:\n\n  * Account\n  * AccountingCode\n  * AccountingPeriod\n  * Amendment\n  * BillingRun\n  * Contact\n  * CreditBalanceAdjustment\n  * CreditMemo\n  * CreditMemoApplication\n  * CreditMemoApplicationItem\n  * CreditMemoItem\n  * DebitMemo\n  * DebitMemoItem\n  * Feature\n  * Invoice\n  * InvoiceAdjustment\n  * InvoiceItem\n  * InvoiceItemAdjustment\n  * JournalEntry\n  * JournalEntryItem\n  * Order\n  * OrderAction\n  * Payment\n  * PaymentApplication\n  * PaymentMethod\n  * PaymentPart\n  * Product\n  * ProductFeature\n  * ProductRatePlan\n  * ProductRatePlanCharge\n  * RatePlan\n  * RatePlanCharge\n  * Refund\n  * RefundApplication\n  * RevenueEvent\n  * RevenueEventItem\n  * RevenueSchedule\n  * RevenueScheduleItem\n  * Subscription\n  * SubscriptionProductFeature\n  * TaxationItem\n  * Usage\n\n#### Tenant level base objects and tenant level event triggers\nZuora identifies the following base objects as the tenant level base objects:\n\n  * AccountingCode\n  * AccountingPeriod\n  * BillingRun\n  * Feature\n  * JournalEntry\n  * JournalEntryItem\n  * Product\n  * ProductFeature\n  * ProductRatePlan\n  * ProductRatePlanCharge\n\nEvent triggers defined on tenant level base objects are tenant level event triggers. Notifications associated with tenant level events are system notifications. \n\n**Note:** Tenant level event triggers and system notifications are only available in the default profile.        \n\n### Define the trigger condition\nThe `condition` field is a [JEXL](http://commons.apache.org/proper/commons-jexl/) expression that specifies when to trigger events. The expression can contain fields from the object that the trigger is defined on.\n\n**Note:** The condition cannot contain fields from [data source](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) objects that are joined to the object that the trigger is defined on.\n\nFor example, the following condition causes an event to be triggered whenever an invoice is posted with an amount greater than 1000:\n\n```changeType == 'UPDATE' && Invoice.Status == 'Posted' && Invoice.Status_old != 'Posted' && Invoice.Amount > 1000```\n\nWhere:\n\n  * `changeType` is a keyword that specifies the type of change that occurred to the Invoice object. For all objects, the supported values of `changeType` are `INSERT`, `UPDATE`,  and `DELETE`.\n  * `Invoice.Status` is the value of the Invoice object's `Status` field after the change occurred.\n  * `Invoice.Status_old` is the value of the Invoice object's `Status` field before the change occurred.\n\nIn the above example, the value of `baseObject` is `Invoice`.\n\n### Limitations \n\nThis event trigger has the following limitations:\n\n* The maximum number of event triggers is 20. If you want to increase the limit, submit a request at [Zuora Global Support](https://support.zuora.com).\n\n* The INSERT change type is not supported on RatePlan base objects.\n\n* The INSERT change type is not supported on SubscriptionProductFeature base objects.\n",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventTriggersId = os
  .route({
    method: 'GET',
    path: '/events/event-triggers/{id}',
    tags: ['Event Triggers'],
    summary: 'Retrieve an event trigger',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsEventTriggersId = os
  .route({
    method: 'PUT',
    path: '/events/event-triggers/{id}',
    tags: ['Event Triggers'],
    summary: 'Update an event trigger',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsEventTriggersId = os
  .route({
    method: 'DELETE',
    path: '/events/event-triggers/{id}',
    tags: ['Event Triggers'],
    summary: 'Delete an event trigger',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
