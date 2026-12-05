import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { MetadataSchema, RefgetServiceInfoSchema } from './components'

export const contract = {
  getSequenceServiceInfo: oc
    .route({
      method: 'GET',
      path: '/sequence/service-info',
      tags: ['Other'],
      summary: 'Retrieve a summary of features this API deployment supports',
      successDescription: 'Display of all known configurations for a service deployment',
    })
    .output(RefgetServiceInfoSchema),
  getSequenceId: oc
    .route({
      method: 'GET',
      path: '/sequence/{id}',
      tags: ['Sequence'],
      summary: 'Get a sequence from a hash',
      description: 'Retrieve a reference sequence using a hash function\n',
      successDescription:
        'Successful retrieval of sequence. Returned as a single string with no line breaks',
    })
    .input(
      type({
        id: type('string'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
  getSequenceIdMetadata: oc
    .route({
      method: 'GET',
      path: '/sequence/{id}/metadata',
      tags: ['Metadata'],
      summary: 'Get reference metadata from a hash',
      description: 'Retrieve a metadata about a reference sequence using a hash identifier',
      successDescription: 'Successful retrieval of sequence metadata',
    })
    .input(type({ id: type('string') }))
    .output(MetadataSchema),
}
