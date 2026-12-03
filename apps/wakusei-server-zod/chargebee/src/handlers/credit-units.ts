import { os } from '@orpc/server'
import * as z from 'zod'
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
                .enum(['active', 'archived'])
                .meta({
                  description:
                    '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['active', 'archived'])
                .meta({
                  description:
                    '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['active'], deprecated: false }),
        )
        .exactOptional(),
      id: z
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
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['ai-tokens'], deprecated: false }),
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
                credit_unit: CreditUnitSchema.meta({
                  description: 'Resource object representing credit_unit',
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

export const postCreditUnits = os
  .route({
    method: 'POST',
    path: '/credit_units',
    tags: ['credit_units'],
    summary: 'Create a credit unit',
    description: 'Creates a new credit unit in the `active` status.\n',
  })
  .output(
    z
      .object({
        credit_unit: CreditUnitSchema.meta({
          description: 'Resource object representing credit unit\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'credit-unit-id': z.string() }))
  .output(
    z
      .object({
        credit_unit: CreditUnitSchema.meta({
          description: 'Resource object representing credit unit\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'credit-unit-id': z.string() }))
  .output(
    z
      .object({
        credit_unit: CreditUnitSchema.meta({
          description: 'Resource object representing credit unit\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'credit-unit-id': z.string() }))
  .output(
    z
      .object({
        credit_unit: CreditUnitSchema.meta({
          description: 'Resource object representing credit unit\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
