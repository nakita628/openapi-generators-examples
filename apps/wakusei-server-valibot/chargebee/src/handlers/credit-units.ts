import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreditUnitSchema } from '../components'

export const getCreditUnits = os
  .route({
    method: 'GET',
    path: '/credit_units',
    tags: ['credit_units'],
    summary: 'List credit units',
    description:
      'Retrieves a paginated list of credit units meeting **all** the conditions specified in the filter parameters.\n',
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
                v.picklist(['active', 'archived']),
                v.description(
                  '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['active', 'archived']),
                v.description(
                  '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['active'], deprecated: false }),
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
              in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['ai-tokens'], deprecated: false }),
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
                credit_unit: v.pipe(
                  CreditUnitSchema,
                  v.description('Resource object representing credit_unit'),
                ),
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

export const postCreditUnits = os
  .route({
    method: 'POST',
    path: '/credit_units',
    tags: ['credit_units'],
    summary: 'Create a credit unit',
    description: 'Creates a new credit unit in the `active` status.\n',
  })
  .output(
    v.pipe(
      v.object({
        credit_unit: v.pipe(
          CreditUnitSchema,
          v.description('Resource object representing credit unit\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditUnitsCreditUnitIdArchiveCommand = os
  .route({
    method: 'POST',
    path: '/credit_units/{credit-unit-id}/archive_command',
    tags: ['credit_units'],
    summary: 'Archive a credit unit',
    description:
      'Archives an `active` credit unit. Once archived, the credit unit can no longer be used to create grant configurations for items and grant configuration overrides for subscriptions. Any grants that were already configured for this credit unit will continue to be effective.\n',
  })
  .input(v.object({ 'credit-unit-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        credit_unit: v.pipe(
          CreditUnitSchema,
          v.description('Resource object representing credit unit\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditUnitsCreditUnitId = os
  .route({
    method: 'POST',
    path: '/credit_units/{credit-unit-id}',
    tags: ['credit_units'],
    summary: 'Update a credit unit',
    description: 'Updates an existing credit unit.\n',
  })
  .input(v.object({ 'credit-unit-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        credit_unit: v.pipe(
          CreditUnitSchema,
          v.description('Resource object representing credit unit\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditUnitsCreditUnitIdReactivateCommand = os
  .route({
    method: 'POST',
    path: '/credit_units/{credit-unit-id}/reactivate_command',
    tags: ['credit_units'],
    summary: 'Reactivate a credit unit',
    description:
      'Reactivates an `archived` credit unit. Once reactivated, the credit unit can be used to configure grants for plans, add-ons, and charges, as well as grant configuration overrides for subscriptions.\n',
  })
  .input(v.object({ 'credit-unit-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        credit_unit: v.pipe(
          CreditUnitSchema,
          v.description('Resource object representing credit unit\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
