import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      currency_code: v.optional(
        v.pipe(
          v.string(),
          v.description('A new currency code for the institution.'),
          v.metadata({ examples: ['NZD'] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('A new title for the institution.'),
          v.metadata({ examples: ['Bank of Foo'] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      merge_into_institution_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
