import { os } from '@orpc/server'
import * as v from 'valibot'
import { LegalAgreementSchema } from '../components'

export const getV1Agreements = os
  .route({
    method: 'GET',
    path: '/v1/agreements',
    tags: ['v1'],
    summary: 'Retrieve Legal Agreements for provided agreements keys',
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      keys: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.array(LegalAgreementSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
