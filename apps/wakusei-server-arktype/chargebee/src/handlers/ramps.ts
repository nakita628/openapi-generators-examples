import { os } from '@orpc/server'
import { type } from 'arktype'
import { RampSchema } from '../components'

export const getRampsRampId = os
  .route({
    method: 'GET',
    path: '/ramps/{ramp-id}',
    tags: ['ramps'],
    summary: 'Retrieve a subscription ramp',
    description: 'Retrieves a specific subscription ramp.\n',
  })
  .input(type({ 'ramp-id': type('string') }))
  .output(type({ ramp: RampSchema.describe('Resource object representing ramp\n') }))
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type("'scheduled' | 'succeeded' | 'failed' | 'draft'").describe(
            '* `scheduled` - Status of the subscription schedule on creation. \n* `succeeded` - The execution status of the schedule if success. \n* `failed` - The execution status of the schedule if failed. \n* `draft` - Status of the subscription schedule considering as draft',
          ),
          'in?': type("'scheduled' | 'succeeded' | 'failed' | 'draft'").describe(
            '* `scheduled` - Status of the subscription schedule on creation. \n* `succeeded` - The execution status of the schedule if success. \n* `failed` - The execution status of the schedule if failed. \n* `draft` - Status of the subscription schedule considering as draft',
          ),
        }),
      ),
      subscription_id: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'effective_from?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
      'updated_at?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
      'sort_by?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'asc?': "'effective_from' | 'updated_at'",
          'desc?': "'effective_from' | 'updated_at'",
          '+': 'delete',
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(type({ ramp: RampSchema.describe('Resource object representing ramp') })).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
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
  .input(type({ 'ramp-id': type('string') }))
  .output(type({ ramp: RampSchema.describe('Resource object representing ramp\n') }))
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
  .input(type({ 'ramp-id': type('string') }))
  .output(type({ ramp: RampSchema.describe('Resource object representing ramp\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
