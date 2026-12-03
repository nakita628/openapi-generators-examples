import { os } from '@orpc/server'
import * as z from 'zod'
import { BusinessEntitySchema, BusinessEntityTransferSchema } from '../components'

export const getBusinessEntitiesBusinessEntityId = os
  .route({
    method: 'GET',
    path: '/business_entities/{business-entity-id}',
    tags: ['business_entities'],
    summary: 'Retrieve a business entity',
    description:
      'Retrieves the `business_entity` resource identified by the specified unique identifier.\n',
  })
  .input(z.object({ 'business-entity-id': z.string() }))
  .output(
    z
      .object({
        business_entity: BusinessEntitySchema.meta({
          description: 'Resource object representing `business_entity`\n.\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessEntitiesBusinessEntityId = os
  .route({
    method: 'POST',
    path: '/business_entities/{business-entity-id}',
    tags: ['business_entities'],
    summary: 'Update business entity',
    description:
      'Updates the `business_entity` resource identified by the specified unique identifier. You can change the `name` and the `status` of the business entity.\n',
  })
  .input(z.object({ 'business-entity-id': z.string() }))
  .output(
    z
      .object({
        business_entity: BusinessEntitySchema.meta({
          description: 'Resource object representing `business_entity`\n.\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessEntities = os
  .route({
    method: 'GET',
    path: '/business_entities',
    tags: ['business_entities'],
    summary: 'List business entities',
    description:
      'Returns a list of `business_entity` resources configured for the site, meeting all the conditions specified in the filter parameters below. By default, this list is sorted by `id` in ascending order.\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      include_deleted: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_present: z
                .enum(['true', 'false'])
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['John'], deprecated: false }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                business_entity: BusinessEntitySchema.meta({
                  description: 'Resource object representing business_entity',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessEntities = os
  .route({
    method: 'POST',
    path: '/business_entities',
    tags: ['business_entities'],
    summary: 'Create a business entity',
    description:
      'Creates a `business_entity` resource for the site. Use this endpoint to set up an additional business unit or brand under your organization, each with its own configuration and data.  \n**Note**\nThis endpoint is available only when [multiple business entities](https://www.chargebee.com/docs/2.0/mbe.html) are enabled for your site.\n',
  })
  .output(
    z
      .object({
        business_entity: BusinessEntitySchema.meta({
          description: 'Resource object representing `business_entity`\n.\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessEntitiesTransfers = os
  .route({
    method: 'GET',
    path: '/business_entities/transfers',
    tags: ['business_entities'],
    summary: 'List business entity transfers',
    description:
      'Returns a list of [business_entity_transfer](/docs/api/business_entity_transfers) resources meeting all the conditions specified in the filter parameters below. By default, this list is sorted by `created_at` in descending order (latest first).  \n**Tip**\n\nTo retrieve a history of all the business entity transfers for a resource, pass the filter parameters [active_resource_id[is]](/docs/api/business_entities/list-the-business-entity-transfers) and [resource_type[]](/docs/api/business_entities/list-the-business-entity-transfers).\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      resource_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['customer'], deprecated: false }),
        )
        .exactOptional(),
      resource_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['9bsvnHgsvmsI'], deprecated: false }),
        )
        .exactOptional(),
      active_resource_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['8gsnbYfsMLds'], deprecated: false }),
        )
        .exactOptional(),
      created_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1702022464'], deprecated: false }),
        )
        .exactOptional(),
      sort_by: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .looseObject({
              asc: z
                .literal('created_at')
                .meta({ examples: [null] })
                .exactOptional(),
              desc: z
                .literal('created_at')
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null] }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                business_entity_transfer: BusinessEntityTransferSchema.meta({
                  description: 'Resource object representing business_entity_transfer',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessEntitiesTransfers = os
  .route({
    method: 'POST',
    path: '/business_entities/transfers',
    tags: ['business_entities'],
    summary: 'Transfer a customer to another business entity',
    description:
      '**Important**\nThis API will not work if you have [specified a business entity](/docs/api/advanced-features#mbe-header-main) in the custom HTTP header.\n\nTransfers one or more [customer](/docs/api/customers) resources from one business entity to another.\n\nThe transfer is executed by creating a copy of the `customer` resource. The original resource is deprecated, while the new copy becomes the active resource.  \nMore details  \n\n#### Prerequisites {#transfer-more-content}\n\n* Transfers must always be initiated for an active `customer` resources and never for a deprecated resources.\n\n* A `customer` resource cannot be transferred more than three times in a single calendar year. For example, if already moved thrice in the year 2023, a `customer` resource can only be moved again in 2024.\n\n* The `customer` resource must not have any of the following:\n\n  * An account hierarchy [relationship](/docs/api/customers/customer-object#relationship).\n\n  * `subscription` resource with\n\n    * `status` `in_trial` or\n    * advance invoice schedules. ([subscription.has_scheduled_advance_invoices](/docs/api/subscriptions/subscription-object#has_scheduled_advance_invoices) as `true`.)\n  * [invoice](/docs/api/invoices) resource with `status` as `pending`. ([Close pending invoices](/docs/api/invoices/close-a-pending-invoice) before invoking this API.)\n\n  * `invoice` resources that are advance invoices. ([invoice.has_advance_charges](/docs/api/invoices/invoice-object#has_advance_charges) as `true`.)\n\n  * [quote](/docs/api/quotes) resources with `status` as `open` or `accepted`.\n\n  * [transaction](/docs/api/transactions) resource with:\n\n    * `status` as `in_progress` or\n    * `status` as `success`, `type` as `authorization`, and a non-zero `amount_capturable`.\n  * Non-zero [unbilled_charges](/docs/api/customers/customer-object#unbilled_charges). ([Invoice unbilled charges](/docs/api/unbilled_charges/create-an-invoice-for-unbilled-charges) before invoking this API.)\n\n  * Non-zero [refundable_credits](/docs/api/customers/customer-object#refundable_credits). ([Apply credits](/docs/api/invoices/apply-credits-for-an-invoice) to unpaid invoices before invoking this API.)\n\n* The `customer` resource must not be a [gifter](/docs/api/gifts/gift-object#gifter) of a gift subscription with [status](/docs/api/gifts/gift-object#status) `scheduled` or `unclaimed`.\n\n#### Mechanics of business entity transfer\n\nWhen calling this endpoint, the active and deprecated resources are processed as follows:\n\n1. For the active resource:\n\n   1. `id` and `active_id` are set to match the deprecated resource\'s `id`.\n   2. `business_entity_id` is set to `destination_business_entity_id` parameter.\n2. For the deprecated resource:\n\n   1. For `customer` and `subscription` resources, the value of `active_id` is set to match the resource `id`.\n   2. The value of `id` is changed to a new random value.\n\n#### Considerations for business entity transfer\n\n* When this API is endpoint is called, Chargebee blocks concurrent calls to incompatible `POST` operations.\n\n* When a resource is transferred more than once, each transfer deprecates the previous active resource and creates a new active resource.\n\n* `payment_source` resources linked to the `customer` are immediately transferred to the destination business entity.\n\n* `subscription` resources linked to the `customer` are transferred automatically to the destination business entity as follows:\n\n  * `active` subscription resources are transferred on their next renewal.\n  * `paused` subscription resources are transferred when resumed.\n  * `future` subscription resources are transferred on their [start_date](/docs/api/subscriptions/subscription-object#start_date).\n  * `non_renewing` and `cancelled` subscription resources are not transferred and remain linked to the deprecated customer resource.\n* Other resources linked to the customer, such as `invoice`, `quote`, `credit_note`, and `transaction`, remain linked to the deprecated customer resource.\n\n* Deprecated `customer` and `subscription` resources are not returned in list APIs such as [List customers](/docs/api/customers/list-customers) or [List subscriptions](/docs/api/subscriptions/list-subscriptions).\n\n**See also**\n\n* [Permitted operations](https://www.chargebee.com/docs/2.0/mbe-data-management-actions.html) on deprecated and active resources.\n* [Additional considerations for business entity transfer.](https://www.chargebee.com/docs/2.0/mbe-about-resources-and-managing-associated-workflow-processes.html)\n\n#### Example\n\nThe following example illustrates the transfer of a `customer` resource from a business entity (source) to another (destination). The example also shows how [payment_source](/docs/api/payment_sources), `subscription`, and `invoice` resources attached to the `customer` resource are affected.\n\n##### 1. Initial state before the transfer\n\nImagine a `customer`\nresource with the `id`\n`Ab6dRFt`\nbelonging to the business entity `acme-us`\n. This customer has a linked `payment_source`\n, `subscription`\n, and an `invoice`\n.\nscreenshot\\|/images/transfer_resource_1.jpg\n\n##### 2. Invoking the API endpoint\n\nTo transfer the `customer` resource to a new business entity `acme-eu`, you would call the endpoint as follows:\n\n```shell\n\ncurl  https://{site}.chargebee.com/api/v2/business_entities/transfers \\\n-u {api_key}:\\\n-d active_resource_ids[0]="Ab6dRFt" \\\n-d destination_business_entity_ids[0]="acme-us" \\\n-d reason_code[0]="correction"\n    \n```\n\nThe `customer` resource is deprecated in favor of a new active `customer` resource. Notice that the `id` of the deprecated `customer` resource is transferred to the new, active `customer` resource. Meanwhile, the deprecated resource is assigned a new random `id`.\n\nThe `payment_source` resource is also deprecated and a new active `payment_source` resource is created and linked to the new `customer` resource. Here too, the active resource adopts the `id` of the deprecated `payment_source`, which in turn is assigned a new random `id`.\n\nThe `subscription` and `invoice` resources remain linked to the deprecated `customer` resource.\nscreenshot\\|/images/transfer_resource_2.jpg\n\n##### 3. Transfer of linked `subscription` resources\n\nWhen the `subscription` renews, it automatically transfers to the business entity of the active `customer` resource. This process mirrors the transfer of the `customer` resource, resulting in a new active `subscription` resource linked to the active `customer` resource and the business entity `acme-eu`.\nscreenshot\\|/images/transfer_resource_3.jpg\n',
  })
  .output(
    z
      .object({
        business_entity_transfer: BusinessEntityTransferSchema.meta({
          description: 'Resource object representing `business_entity_transfer`\n.\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
