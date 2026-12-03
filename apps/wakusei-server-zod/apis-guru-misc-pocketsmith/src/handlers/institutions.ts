import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountSchema, InstitutionSchema } from '../components'

export const getInstitutionsId = os
  .route({
    method: 'GET',
    path: '/institutions/{id}',
    tags: ['Institutions'],
    summary: 'Get institution',
    description: 'Gets an institution by its ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InstitutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstitutionsId = os
  .route({
    method: 'PUT',
    path: '/institutions/{id}',
    tags: ['Institutions'],
    summary: 'Update institution',
    description: 'Updates the title and currency code for an institution.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency_code: z
        .string()
        .meta({ description: 'A new currency code for the institution.', examples: ['NZD'] })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: 'A new title for the institution.', examples: ['Bank of Foo'] })
        .exactOptional(),
    }),
  )
  .output(InstitutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstitutionsId = os
  .route({
    method: 'DELETE',
    path: '/institutions/{id}',
    tags: ['Institutions'],
    summary: 'Delete institution',
    description:
      'Deletes an institution and all data within. Alternatively, another institution can be provided to merge the data into to avoid losing it.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      merge_into_institution_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstitutionsIdAccounts = os
  .route({
    method: 'GET',
    path: '/institutions/{id}/accounts',
    tags: ['Accounts'],
    summary: 'List accounts in institution',
    description: 'Lists accounts belonging to an institution by its ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
