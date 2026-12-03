import { os } from '@orpc/server'
import * as z from 'zod'
import { RampSchema } from '../components'

export const getRampsRampId = os
  .route({
    method: 'GET',
    path: '/ramps/{ramp-id}',
    tags: ['ramps'],
    summary: 'Retrieve a subscription ramp',
    description: 'Retrieves a specific subscription ramp.\n',
  })
  .input(z.object({ 'ramp-id': z.string() }))
  .output(
    z
      .object({ ramp: RampSchema.meta({ description: 'Resource object representing ramp\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRamps = os
  .route({
    method: 'GET',
    path: '/ramps',
    tags: ['ramps'],
    summary: 'List subscription ramps',
    description:
      'Lists the subscription ramps that match the criteria provided in the filter parameters.  \n**Note**\nBy default, the ramps are returned [sorted](/docs/api/ramps/list-ramps) in descending order (latest first) by [updated_at](/docs/api/ramps/ramp-object#updated_at).\n',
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
      status: z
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
                .enum(['scheduled', 'succeeded', 'failed', 'draft'])
                .meta({
                  description:
                    '* `scheduled` - Status of the subscription schedule on creation. \n* `succeeded` - The execution status of the schedule if success. \n* `failed` - The execution status of the schedule if failed. \n* `draft` - Status of the subscription schedule considering as draft',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['scheduled', 'succeeded', 'failed', 'draft'])
                .meta({
                  description:
                    '* `scheduled` - Status of the subscription schedule on creation. \n* `succeeded` - The execution status of the schedule if success. \n* `failed` - The execution status of the schedule if failed. \n* `draft` - Status of the subscription schedule considering as draft',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['SCHEDULED'], deprecated: false }),
        )
        .exactOptional(),
      subscription_id: z.preprocess(
        (val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        },
        z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['8gsnbYfsMLds'], deprecated: false }),
      ),
      effective_from: z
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
            .meta({ examples: ['1435054328'], deprecated: false }),
        )
        .exactOptional(),
      updated_at: z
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
            .meta({ examples: ['1435052328'], deprecated: false }),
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
                .enum(['effective_from', 'updated_at'])
                .meta({ examples: [null] })
                .exactOptional(),
              desc: z
                .enum(['effective_from', 'updated_at'])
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
                ramp: RampSchema.meta({ description: 'Resource object representing ramp' }),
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

export const postRampsRampIdUpdate = os
  .route({
    method: 'POST',
    path: '/ramps/{ramp-id}/update',
    tags: ['ramps'],
    summary: 'Update a subscription ramp',
    description:
      "Updates an existing subscription ramp by replacing its current attribute values with the new parameters provided. When using this API to modify a ramp, make sure to include all the ramp's attributes as you would do during creation of the ramp with the necessary values updated.\n**Example: step-by-step flow**\nThe following steps explains how to update effective_from value of an existing ramp.\n\n**Step 1: Retrieve current ramp values**\n\n1. Send a request to retrieve the current values of all parameters for the subscription ramp using [Retrieve a subscription ramp](/docs/api/ramps/retrieve-a-ramp) API.\n2. Review the response to get the current values of the ramp's attributes. Note down all the parameters and their values.\n\n**Step 2: Update ramp with new values**\n\n1. Prepare the request to update the ramp.\n   * Update the effective_from value in the noted down attributes of ramp from the previous step.\n   * Ensure all parameters, even those not being changed, are included in the request.\n2. Send the prepared request to [Update subscription ramp](/docs/api/ramps/update-a-subscription-ramp) API.\n   * Verify the response object to ensure a successful subscription ramp update. If it returns an error, repeat step 1 again.\n\n**Note**\n\n* **Ramp status** : You cannot update a ramp in `succeeded` or `failed` [status](/docs/api/ramps/ramp-object#status).\n* **Advance invoice** : You cannot update ramps for subscriptions that have an [advance invoice schedule](/docs/api/advance_invoice_schedules).\n",
  })
  .input(z.object({ 'ramp-id': z.string() }))
  .output(
    z
      .object({ ramp: RampSchema.meta({ description: 'Resource object representing ramp\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRampsRampIdDelete = os
  .route({
    method: 'POST',
    path: '/ramps/{ramp-id}/delete',
    tags: ['ramps'],
    summary: 'Delete a subscription ramp',
    description:
      'Deletes the specified subscription ramp. However, Chargebee only allows deleting a ramp if it does not conflict with future ramps on the subscription. The following checks are performed to ensure compatibility:  \n\n|               Condition                |                                                           Restriction                                                           |\n|----------------------------------------|---------------------------------------------------------------------------------------------------------------------------------|\n| The ramp contains `items_to_add[]`     | The ramp cannot be deleted if any of the items in `items_to_add[]` are scheduled to be updated or removed in a subsequent ramp. |\n| The ramp contains `coupons_to_add[]`   | The ramp cannot be deleted if any of the coupons in `coupons_to_add[]` are scheduled to be removed in a subsequent ramp.        |\n| The ramp contains `discounts_to_add[]` | The ramp cannot be deleted if any of the discounts in `discounts_to_add[]` are scheduled to be removed in a subsequent ramp.    |\n\n',
  })
  .input(z.object({ 'ramp-id': z.string() }))
  .output(
    z
      .object({ ramp: RampSchema.meta({ description: 'Resource object representing ramp\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
