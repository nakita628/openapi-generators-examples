import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrderSchema } from '../components'

export const getOrders = os
  .route({
    method: 'GET',
    path: '/orders',
    tags: ['orders'],
    summary: 'List orders',
    description: 'This API is used to retrieve a list of all the available orders.\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      include_deleted: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      exclude_deleted_credit_notes: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['890'], deprecated: false }),
        ),
      ),
      invoice_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['INVOICE_982'], deprecated: false }),
        ),
      ),
      subscription_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(
                v.picklist([
                  'new',
                  'processing',
                  'complete',
                  'cancelled',
                  'voided',
                  'queued',
                  'awaiting_shipment',
                  'on_hold',
                  'delivered',
                  'shipped',
                  'partially_delivered',
                  'returned',
                ]),
                v.description(
                  "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist([
                  'new',
                  'processing',
                  'complete',
                  'cancelled',
                  'voided',
                  'queued',
                  'awaiting_shipment',
                  'on_hold',
                  'delivered',
                  'shipped',
                  'partially_delivered',
                  'returned',
                ]),
                v.description(
                  "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist([
                  'new',
                  'processing',
                  'complete',
                  'cancelled',
                  'voided',
                  'queued',
                  'awaiting_shipment',
                  'on_hold',
                  'delivered',
                  'shipped',
                  'partially_delivered',
                  'returned',
                ]),
                v.description(
                  "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist([
                  'new',
                  'processing',
                  'complete',
                  'cancelled',
                  'voided',
                  'queued',
                  'awaiting_shipment',
                  'on_hold',
                  'delivered',
                  'shipped',
                  'partially_delivered',
                  'returned',
                ]),
                v.description(
                  "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['queued'], deprecated: false }),
        ),
      ),
      shipping_date: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
      shipped_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
      order_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(
                v.picklist(['manual', 'system_generated']),
                v.description(
                  "* `manual` - The order has been created by the the user using Chargebee's legacy order management system.\n* `system_generated` - The order has been created by Chargebee automatically based on the preferences set by the user.",
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['manual', 'system_generated']),
                v.description(
                  "* `manual` - The order has been created by the the user using Chargebee's legacy order management system.\n* `system_generated` - The order has been created by Chargebee automatically based on the preferences set by the user.",
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['manual', 'system_generated']),
                v.description(
                  "* `manual` - The order has been created by the the user using Chargebee's legacy order management system.\n* `system_generated` - The order has been created by Chargebee automatically based on the preferences set by the user.",
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['manual', 'system_generated']),
                v.description(
                  "* `manual` - The order has been created by the the user using Chargebee's legacy order management system.\n* `system_generated` - The order has been created by Chargebee automatically based on the preferences set by the user.",
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['system_generated'], deprecated: false }),
        ),
      ),
      order_date: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
      paid_on: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1243545465'], deprecated: false }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
      resent_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(
                v.picklist(['fully_resent', 'partially_resent']),
                v.description(
                  '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['fully_resent', 'partially_resent']),
                v.description(
                  '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['fully_resent', 'partially_resent']),
                v.description(
                  '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['fully_resent', 'partially_resent']),
                v.description(
                  '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['fully_resent'], deprecated: false }),
        ),
      ),
      is_resent: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['false'], deprecated: false }),
        ),
      ),
      original_order_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1xRt6ifdr'], deprecated: false }),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.looseObject({
              asc: v.pipe(
                v.picklist(['created_at', 'updated_at']),
                v.metadata({ examples: [null] }),
              ),
              desc: v.pipe(
                v.picklist(['created_at', 'updated_at']),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                order: v.pipe(OrderSchema, v.description('Resource object representing order')),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrders = os
  .route({
    method: 'POST',
    path: '/orders',
    tags: ['orders'],
    summary: 'Create an order',
    description:
      '#### Deprecated\n\nChargebee no longer supports this endpoint, see [here](https://www.chargebee.com/docs/1.0/manual_orders_deprecate.html)\nfor more information. Contact [Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support)\nfor additional assistance or if you have concerns about this update.\n',
  })
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersImportOrder = os
  .route({
    method: 'POST',
    path: '/orders/import_order',
    tags: ['orders'],
    summary: 'Import an order',
    description:
      'Import an order for an invoice with one or more line items. The import order bulk operation is to be applied on an imported invoice.\n',
  })
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdAssignOrderNumber = os
  .route({
    method: 'POST',
    path: '/orders/{order-id}/assign_order_number',
    tags: ['orders'],
    summary: 'Assign order number',
    description:
      'Assigns order number to the order based on the settings, if not already assigned\n',
  })
  .input(v.object({ 'order-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdResend = os
  .route({
    method: 'POST',
    path: '/orders/{order-id}/resend',
    tags: ['orders'],
    summary: 'Resend an order',
    description:
      'Resend an existing order. This will help in resending an existing order in full or partial. Upto 5 resend operations are allowed per . When resent fully, the original order is canceled.\n',
  })
  .input(v.object({ 'order-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdReopen = os
  .route({
    method: 'POST',
    path: '/orders/{order-id}/reopen',
    tags: ['orders'],
    summary: 'Reopen a cancelled order',
    description: 'This API is used to re-open a cancelled order\n',
  })
  .input(v.object({ 'order-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdCancel = os
  .route({
    method: 'POST',
    path: '/orders/{order-id}/cancel',
    tags: ['orders'],
    summary: 'Cancel an order',
    description: 'Cancel order and create a refundable credit note for the order\n',
  })
  .input(v.object({ 'order-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/orders/{order-id}',
    tags: ['orders'],
    summary: 'Retrieve an order',
    description: 'Retrieves an order corresponding to the order id passed.\n',
  })
  .input(v.object({ 'order-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderId = os
  .route({
    method: 'POST',
    path: '/orders/{order-id}',
    tags: ['orders'],
    summary: 'Update an order',
    description:
      'Updates an order. If the status of an order is changed while updating the order, the status_update_at attribute is set with the current time.\n',
  })
  .input(v.object({ 'order-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdDelete = os
  .route({
    method: 'POST',
    path: '/orders/{order-id}/delete',
    tags: ['orders'],
    summary: 'Delete an imported order',
    description:
      'Deletes only [Imported Order](/docs/api/orders/import-an-order)\n.Delete does not happen if the order was refunded. It goes through if order refund was initiated and is in "refund_due" state.\n',
  })
  .input(v.object({ 'order-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdCreateRefundableCreditNote = os
  .route({
    method: 'POST',
    path: '/orders/{order-id}/create_refundable_credit_note',
    tags: ['orders'],
    summary: 'Create a refundable credit note',
    description: 'This API is used to create a refundable credit note for the order\n',
  })
  .input(v.object({ 'order-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        order: v.pipe(OrderSchema, v.description('Resource object representing order\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
