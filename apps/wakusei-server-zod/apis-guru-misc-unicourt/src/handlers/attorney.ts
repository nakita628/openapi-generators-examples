import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ attorneyId: z.string().length(18) }))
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
    z.object({
      attorneyId: z
        .string()
        .length(18)
        .meta({ examples: ['ATTYgu01be2e4de654'] }),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PartyAttorneyAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
