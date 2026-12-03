import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesRoutingSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../components'

export const getMtermvectors = os
  .route({
    method: 'GET',
    path: '/_mtermvectors',
    tags: ['document'],
    summary: 'Get multiple term vectors',
    description:
      'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TypesIdSchema).array(),
      ),
      'fields?': TypesFieldsSchema,
      'field_statistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offsets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'payloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'positions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'preference?': type('string'),
      'realtime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routing?': TypesRoutingSchema,
      'term_statistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'version?': TypesVersionNumberSchema,
      'version_type?': TypesVersionTypeSchema,
      'docs?': type(GlobalMtermvectorsOperationSchema)
        .array()
        .describe('An array of existing or artificial documents.'),
    }),
  )
  .output(type({ docs: type(GlobalMtermvectorsTermVectorsResultSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMtermvectors = os
  .route({
    method: 'POST',
    path: '/_mtermvectors',
    tags: ['document'],
    summary: 'Get multiple term vectors',
    description:
      'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TypesIdSchema).array(),
      ),
      'fields?': TypesFieldsSchema,
      'field_statistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offsets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'payloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'positions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'preference?': type('string'),
      'realtime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routing?': TypesRoutingSchema,
      'term_statistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'version?': TypesVersionNumberSchema,
      'version_type?': TypesVersionTypeSchema,
      'docs?': type(GlobalMtermvectorsOperationSchema)
        .array()
        .describe('An array of existing or artificial documents.'),
    }),
  )
  .output(type({ docs: type(GlobalMtermvectorsTermVectorsResultSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
