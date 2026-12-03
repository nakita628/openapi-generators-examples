import { os } from '@orpc/server'
import * as v from 'valibot'
import { AttorneySchema, PartyAttorneyAssociationsSchema } from '../components'

export const getAttorneyAttorneyId = os
  .route({
    method: 'GET',
    path: '/attorney/{attorneyId}',
    tags: ['Case Docket API'],
    summary: 'Gets details for a requested Attorney ID.',
    description: 'Retrieve the attorney with the specified attorneyId value.',
    successDescription: 'The request is recieved.',
  })
  .input(v.object({ attorneyId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(AttorneySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttorneyAttorneyIdAssociatedParties = os
  .route({
    method: 'GET',
    path: '/attorney/{attorneyId}/associatedParties',
    tags: ['Case Docket API'],
    summary: 'Gets Associated Party details for a requested Attorney ID.',
    description:
      'Retrieve the parties represented by the attorney with the specified attorneyId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    v.object({
      attorneyId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['ATTYgu01be2e4de654'] }),
      ),
      pageNumber: v.optional(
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
  .output(PartyAttorneyAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
