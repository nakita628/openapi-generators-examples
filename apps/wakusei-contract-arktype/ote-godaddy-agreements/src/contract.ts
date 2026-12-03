import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { LegalAgreementSchema } from './components'

export const contract = {
  getV1Agreements: oc
    .route({
      method: 'GET',
      path: '/v1/agreements',
      tags: ['v1'],
      summary: 'Retrieve Legal Agreements for provided agreements keys',
      successDescription: 'Request was successful',
    })
    .input(
      type({
        keys: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(LegalAgreementSchema).array()),
}
