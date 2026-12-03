import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      keys: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  )
  .output(z.array(LegalAgreementSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
