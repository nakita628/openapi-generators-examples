import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Collections'],
    summary: 'All Collections',
    description:
      'The `/collections` endpoint returns a list of all [collections](https://www.getpostman.com/docs/collections) that are accessible by you. The list includes your own collections and the collections that you have subscribed to.\n\nThe response contains an array of collection information containing the `name`, `id`, `owner` and `uid` of each collection.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Valid Response',
  })
  .output(
    type({
      'collections?': type(
        type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollections = os
  .route({
    method: 'POST',
    path: '/collections',
    tags: ['Collections'],
    summary: 'Create Collection',
    description:
      'This endpoint allows you to create collections using the Postman Collection v2 format. For more information about the v2 schema, check the format [here](https://schema.getpostman.com/json/collection/v2.0.0/docs/index.html).\n\nOn successful creation of the collection, the response returns the collection `name`, `id` and the `uid`.\n\nYou can also specify the context of a workspace to create a collection in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Create Collection in a Workspace',
  })
  .input(
    type({
      'collection?': type({
        'info?': type({ 'description?': 'string', 'name?': 'string', 'schema?': 'string' }),
        'item?': type(
          type({
            'item?': type(
              type({
                'name?': 'string',
                'request?': type({
                  'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                  'description?': 'string',
                  'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                  'method?': 'string',
                  'url?': 'string',
                }),
              }),
            ).array(),
            'name?': 'string',
          }),
        ).array(),
      }),
    }),
  )
  .output(type({ 'collection?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsForkCollectionUid = os
  .route({
    method: 'POST',
    path: '/collections/fork/{collection_uid}',
    tags: ['Collections'],
    summary: 'Create a Fork',
    description:
      'This endpoint allows you to create a fork from an existing collection.\n\nOn successful creation of the collection, the response returns the collection `name`, `id`, `uid` along with `fork` information.\n\nYou can also specify the context of a workspace to fork a collection in by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
  })
  .input(
    type({ collection_uid: type('string'), 'workspace?': type('string'), 'name?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsMerge = os
  .route({
    method: 'POST',
    path: '/collections/merge',
    tags: ['Collections'],
    summary: 'Merge a Fork',
    description:
      'This endpoint allows you to merge a forked collection back to its destination collection.\n\nOn successful creation of the collection, the response returns the collection `name`, `id` and `uid`.\n\nYou need to specify the fork UID (as `source`) and destination collection UID (as `destination`) in the request body.\n\nOptionally, you can also specify the merge strategy as either `deleteSource` or `updateSourceWithDestination`. Following is an explanation of the merge strategies\n\n| Merge Strategy | Behaviour |\n| --- | --- |\n| deleteSource | Forked collection is deleted after merging |\n| updateSourceWithDestination | Forked collection is up to date with changes in destination collection |\n\nIf the collections cannot be merged (due to conflicts), appropriate error messages will be returned.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
  })
  .input(type({ 'destination?': 'string', 'source?': 'string', 'strategy?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionUid = os
  .route({
    method: 'GET',
    path: '/collections/{collection_uid}',
    tags: ['Collections'],
    summary: 'Single Collection ',
    description:
      'Access the contents of a collection that is accessible to you using its unique id (`uid`).\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Valid Response',
  })
  .input(type({ collection_uid: type('string') }))
  .output(
    type({
      'collection?': type({
        'info?': type({
          '_postman_id?': 'string',
          'description?': 'string',
          'name?': 'string',
          'schema?': 'string',
        }),
        'item?': type(
          type({
            'event?': type(
              type({
                'listen?': 'string',
                'script?': type({ 'exec?': 'string', 'type?': 'string' }),
              }),
            ).array(),
            'id?': 'string',
            'name?': 'string',
            'request?': type({
              'body?': type({ 'formdata?': 'unknown[]', 'mode?': 'string' }),
              'description?': 'string',
              'header?': type(
                type({ 'description?': 'string', 'key?': 'string', 'value?': 'string' }),
              ).array(),
              'method?': 'string',
              'url?': 'string',
            }),
            'response?': 'unknown[]',
          }),
        ).array(),
        'variables?': 'unknown[]',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCollectionsCollectionUid = os
  .route({
    method: 'PUT',
    path: '/collections/{collection_uid}',
    tags: ['Collections'],
    summary: 'Update Collection',
    description:
      'This endpoint allows you to update an existing collection using the Postman Collection v2 format. For more information about the v2 schema, check the format [here](https://schema.getpostman.com/json/collection/v2.0.0/docs/index.html).\n\nOn successful updation of the collection, the response returns the collection `name`, `id` and `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.\n\nNote: Please be careful when trying to update the collection, as the existing collection will be replaced by the request body.',
    successDescription: 'Collection Updated',
  })
  .input(
    type({
      collection_uid: type('string'),
      'collection?': type({
        'info?': type({
          '_postman_id?': 'string',
          'description?': 'string',
          'name?': 'string',
          'schema?': 'string',
        }),
        'item?': type(
          type({
            'item?': type(
              type({
                'name?': 'string',
                'request?': type({
                  'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                  'description?': 'string',
                  'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                  'method?': 'string',
                  'url?': 'string',
                }),
              }),
            ).array(),
            'name?': 'string',
          }),
        ).array(),
      }),
    }),
  )
  .output(type({ 'collection?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionUid = os
  .route({
    method: 'DELETE',
    path: '/collections/{collection_uid}',
    tags: ['Collections'],
    summary: 'Delete Collection',
    description:
      'This endpoint allows you to delete an existing collection.\n\nOn successful deletion of the collection, the response returns the `id` and `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Collection Deleted',
  })
  .input(type({ collection_uid: type('string') }))
  .output(type({ 'collection?': type({ 'id?': 'string', 'uid?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
