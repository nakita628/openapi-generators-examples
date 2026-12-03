import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GlobalMgetOperationSchema,
  GlobalMgetResponseItemSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  TypesFieldsSchema,
  TypesIdsSchema,
  TypesRoutingSchema,
} from '../components'

export const getMget = os
  .route({
    method: 'GET',
    path: '/_mget',
    tags: ['document'],
    summary: 'Get multiple documents',
    description:
      'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    type({
      'preference?': type('string'),
      'realtime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routing?': TypesRoutingSchema,
      '_source?': GlobalSearchTypesSourceConfigParamSchema,
      '_source_excludes?': TypesFieldsSchema,
      '_source_includes?': TypesFieldsSchema,
      'stored_fields?': TypesFieldsSchema,
      'docs?': type(GlobalMgetOperationSchema)
        .array()
        .describe(
          'The documents you want to retrieve. Required if no index is specified in the request URI.',
        ),
      'ids?': TypesIdsSchema.describe(
        'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
      ),
    }),
  )
  .output(
    type({
      docs: type(GlobalMgetResponseItemSchema)
        .array()
        .describe(
          'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMget = os
  .route({
    method: 'POST',
    path: '/_mget',
    tags: ['document'],
    summary: 'Get multiple documents',
    description:
      'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    type({
      'preference?': type('string'),
      'realtime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routing?': TypesRoutingSchema,
      '_source?': GlobalSearchTypesSourceConfigParamSchema,
      '_source_excludes?': TypesFieldsSchema,
      '_source_includes?': TypesFieldsSchema,
      'stored_fields?': TypesFieldsSchema,
      'docs?': type(GlobalMgetOperationSchema)
        .array()
        .describe(
          'The documents you want to retrieve. Required if no index is specified in the request URI.',
        ),
      'ids?': TypesIdsSchema.describe(
        'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
      ),
    }),
  )
  .output(
    type({
      docs: type(GlobalMgetResponseItemSchema)
        .array()
        .describe(
          'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
