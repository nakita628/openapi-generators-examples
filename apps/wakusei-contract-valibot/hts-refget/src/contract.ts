import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524'),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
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
    .input(v.object({ id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524') }))
    .output(MetadataSchema),
}
