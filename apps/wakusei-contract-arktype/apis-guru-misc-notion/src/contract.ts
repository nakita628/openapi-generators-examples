import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getV1BlocksId: oc
    .route({
      method: 'GET',
      path: '/v1/blocks/{id}',
      tags: ['Blocks'],
      summary: 'Retrieve a block',
      description: 'Retrieve a block',
      successDescription: '200 Success - Retrieve a block',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'created_time?': 'string',
        'has_children?': 'boolean',
        'id?': 'string',
        'last_edited_time?': 'string',
        'object?': 'string',
        'paragraph?': type({
          'text?': type(
            type({
              'annotations?': type({
                'bold?': 'boolean',
                'code?': 'boolean',
                'color?': 'string',
                'italic?': 'boolean',
                'strikethrough?': 'boolean',
                'underline?': 'boolean',
              }),
              'href?': 'unknown | null',
              'plain_text?': 'string',
              'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
              'type?': 'string',
            }),
          ).array(),
        }),
        'type?': 'string',
      }),
    ),
  deleteV1BlocksId: oc
    .route({
      method: 'DELETE',
      path: '/v1/blocks/{id}',
      tags: ['Blocks'],
      summary: 'Delete a block',
      description: 'Delete a block',
      successDescription: '200 Success - Delete a block',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'archived?': 'boolean',
        'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'created_time?': 'string',
        'has_children?': 'boolean',
        'id?': 'string',
        'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'last_edited_time?': 'string',
        'object?': 'string',
        'paragraph?': type({
          'text?': type(
            type({
              'annotations?': type({
                'bold?': 'boolean',
                'code?': 'boolean',
                'color?': 'string',
                'italic?': 'boolean',
                'strikethrough?': 'boolean',
                'underline?': 'boolean',
              }),
              'href?': 'unknown | null',
              'plain_text?': 'string',
              'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
              'type?': 'string',
            }),
          ).array(),
        }),
        'type?': 'string',
      }),
    ),
  patchV1BlocksId: oc
    .route({
      method: 'PATCH',
      path: '/v1/blocks/{id}',
      tags: ['Blocks'],
      summary: 'Update a block',
      description:
        'This endpoint allows you to update block content. [See Full Documentation](https://developers.notion.com/reference/update-a-block)',
      successDescription: '200 Success - Update a block',
    })
    .input(
      type({
        id: type('string'),
        'paragraph?': type({
          'rich_text?': type(
            type({ 'text?': type({ 'content?': 'string' }), 'type?': 'string' }),
          ).array(),
        }),
      }),
    )
    .output(
      type({
        'created_time?': 'string',
        'has_children?': 'boolean',
        'id?': 'string',
        'last_edited_time?': 'string',
        'object?': 'string',
        'paragraph?': type({
          'text?': type(
            type({
              'annotations?': type({
                'bold?': 'boolean',
                'code?': 'boolean',
                'color?': 'string',
                'italic?': 'boolean',
                'strikethrough?': 'boolean',
                'underline?': 'boolean',
              }),
              'href?': 'unknown | null',
              'plain_text?': 'string',
              'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
              'type?': 'string',
            }),
          ).array(),
        }),
        'type?': 'string',
      }),
    ),
  getV1BlocksIdChildren: oc
    .route({
      method: 'GET',
      path: '/v1/blocks/{id}/children',
      tags: ['Blocks'],
      summary: 'Retrieve block children',
      description: 'Retrieve block children',
      successDescription: '200 Success - Retrieve block children',
    })
    .input(type({ id: type('string'), 'page_size?': type('string') }))
    .output(
      type({
        'has_more?': 'boolean',
        'next_cursor?': 'unknown | null',
        'object?': 'string',
        'results?': type(
          type({
            'created_time?': 'string',
            'has_children?': 'boolean',
            'id?': 'string',
            'last_edited_time?': 'string',
            'object?': 'string',
            'paragraph?': type({
              'text?': type(
                type({
                  'annotations?': type({
                    'bold?': 'boolean',
                    'code?': 'boolean',
                    'color?': 'string',
                    'italic?': 'boolean',
                    'strikethrough?': 'boolean',
                    'underline?': 'boolean',
                  }),
                  'href?': 'unknown | null',
                  'plain_text?': 'string',
                  'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                  'type?': 'string',
                }),
              ).array(),
            }),
            'type?': 'string',
            'unsupported?': type({}),
          }),
        ).array(),
      }),
    ),
  patchV1BlocksIdChildren: oc
    .route({
      method: 'PATCH',
      path: '/v1/blocks/{id}/children',
      tags: ['Blocks'],
      summary: 'Append block children',
      description: 'Append block children',
      successDescription: '200 Success - Append block children',
    })
    .input(
      type({
        id: type('string'),
        'children?': type(
          type({
            'heading_2?': type({
              'text?': type(
                type({ 'text?': type({ 'content?': 'string' }), 'type?': 'string' }),
              ).array(),
            }),
            'object?': 'string',
            'paragraph?': type({
              'rich_text?': type(
                type({
                  'text?': type({ 'content?': 'string', 'link?': type({ 'url?': 'string' }) }),
                  'type?': 'string',
                }),
              ).array(),
            }),
            'type?': 'string',
          }),
        ).array(),
      }),
    )
    .output(
      type({
        'child_page?': type({ 'title?': 'string' }),
        'created_time?': 'string',
        'has_children?': 'boolean',
        'id?': 'string',
        'last_edited_time?': 'string',
        'object?': 'string',
        'type?': 'string',
      }),
    ),
  getV1Comments: oc
    .route({
      method: 'GET',
      path: '/v1/comments',
      tags: ['Comments'],
      summary: 'Retrieve comments',
      description: 'Retrieve a user object using the ID specified in the request path.',
      successDescription: '200 Success - Retrieve a comment',
    })
    .input(type({ 'block_id?': type('string'), 'page_size?': type('string') }))
    .output(
      type({
        'comment?': type({}),
        'has_more?': 'boolean',
        'next_cursor?': 'unknown | null',
        'object?': 'string',
        'results?': type(
          type({
            'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
            'created_time?': 'string',
            'discussion_id?': 'string',
            'id?': 'string',
            'last_edited_time?': 'string',
            'object?': 'string',
            'parent?': type({ 'block_id?': 'string', 'type?': 'string' }),
            'rich_text?': type(
              type({
                'annotations?': type({
                  'bold?': 'boolean',
                  'code?': 'boolean',
                  'color?': 'string',
                  'italic?': 'boolean',
                  'strikethrough?': 'boolean',
                  'underline?': 'boolean',
                }),
                'href?': 'unknown | null',
                'plain_text?': 'string',
                'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                'type?': 'string',
              }),
            ).array(),
          }),
        ).array(),
        'type?': 'string',
      }),
    ),
  getV1DatabasesId: oc
    .route({
      method: 'GET',
      path: '/v1/databases/{id}',
      tags: ['Databases'],
      summary: 'Retrieve a database',
      description: 'Retrieves a database object using the ID specified in the request path. ',
      successDescription: '200 Success - Retrieve a Database',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'archived?': 'boolean',
        'cover?': 'unknown | null',
        'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'created_time?': 'string',
        'icon?': 'unknown | null',
        'id?': 'string',
        'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'last_edited_time?': 'string',
        'object?': 'string',
        'parent?': type({ 'page_id?': 'string', 'type?': 'string' }),
        'properties?': type({
          'Author?': type({
            'id?': 'string',
            'multi_select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'name?': 'string',
            'type?': 'string',
          }),
          'Link?': type({
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
            'url?': type({}),
          }),
          'Name?': type({
            'id?': 'string',
            'name?': 'string',
            'title?': type({}),
            'type?': 'string',
          }),
          'Publisher?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Publishing/Release Date?': type({
            'date?': type({}),
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
          }),
          'Read?': type({
            'checkbox?': type({}),
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
          }),
          'Score /5?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Status?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Summary?': type({
            'id?': 'string',
            'name?': 'string',
            'rich_text?': type({}),
            'type?': 'string',
          }),
          'Type?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
        }),
        'title?': type(
          type({
            'annotations?': type({
              'bold?': 'boolean',
              'code?': 'boolean',
              'color?': 'string',
              'italic?': 'boolean',
              'strikethrough?': 'boolean',
              'underline?': 'boolean',
            }),
            'href?': 'unknown | null',
            'plain_text?': 'string',
            'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
            'type?': 'string',
          }),
        ).array(),
        'url?': 'string',
      }),
    ),
  patchV1DatabasesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/databases/{id}',
      tags: ['Databases'],
      summary: 'Update a database',
      description: 'Update a database',
      successDescription: '200 Success - Update a Database',
    })
    .input(
      type({
        id: type('string'),
        'properties?': type({ 'Wine Pairing?': type({ 'rich_text?': type({}) }) }),
        'title?': type(type({ 'text?': type({ 'content?': 'string' }) })).array(),
      }),
    )
    .output(
      type({
        'archived?': 'boolean',
        'cover?': 'unknown | null',
        'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'created_time?': 'string',
        'icon?': 'unknown | null',
        'id?': 'string',
        'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'last_edited_time?': 'string',
        'object?': 'string',
        'parent?': type({ 'page_id?': 'string', 'type?': 'string' }),
        'properties?': type({
          'Author?': type({
            'id?': 'string',
            'multi_select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'name?': 'string',
            'type?': 'string',
          }),
          'Link?': type({
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
            'url?': type({}),
          }),
          'Name?': type({
            'id?': 'string',
            'name?': 'string',
            'title?': type({}),
            'type?': 'string',
          }),
          'Publisher?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Publishing/Release Date?': type({
            'date?': type({}),
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
          }),
          'Read?': type({
            'checkbox?': type({}),
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
          }),
          'Score /5?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Status?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Summary?': type({
            'id?': 'string',
            'name?': 'string',
            'rich_text?': type({}),
            'type?': 'string',
          }),
          'Type?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Wine Pairing?': type({
            'id?': 'string',
            'name?': 'string',
            'rich_text?': type({}),
            'type?': 'string',
          }),
        }),
        'title?': type(
          type({
            'annotations?': type({
              'bold?': 'boolean',
              'code?': 'boolean',
              'color?': 'string',
              'italic?': 'boolean',
              'strikethrough?': 'boolean',
              'underline?': 'boolean',
            }),
            'href?': 'unknown | null',
            'plain_text?': 'string',
            'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
            'type?': 'string',
          }),
        ).array(),
        'url?': 'string',
      }),
    ),
  postV1DatabasesIdQuery: oc
    .route({
      method: 'POST',
      path: '/v1/databases/{id}/query',
      tags: ['Databases'],
      summary: 'Query a database',
      description: 'Query a database',
      successDescription: '200 Success - Query a Database (Single Filter)',
    })
    .input(
      type({
        id: type('string'),
        'filter?': type({ 'property?': 'string', 'select?': type({ 'equals?': 'string' }) }),
      }),
    )
    .output(
      type({
        'has_more?': 'boolean',
        'next_cursor?': 'unknown | null',
        'object?': 'string',
        'results?': type(
          type({
            'archived?': 'boolean',
            'cover?': 'unknown | null',
            'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
            'created_time?': 'string',
            'icon?': 'unknown | null',
            'id?': 'string',
            'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
            'last_edited_time?': 'string',
            'object?': 'string',
            'parent?': type({ 'database_id?': 'string', 'type?': 'string' }),
            'properties?': type({
              'Author?': type({
                'id?': 'string',
                'multi_select?': type(
                  type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                ).array(),
                'type?': 'string',
              }),
              'Link?': type({ 'id?': 'string', 'type?': 'string', 'url?': 'string' }),
              'Name?': type({
                'id?': 'string',
                'title?': type(
                  type({
                    'annotations?': type({
                      'bold?': 'boolean',
                      'code?': 'boolean',
                      'color?': 'string',
                      'italic?': 'boolean',
                      'strikethrough?': 'boolean',
                      'underline?': 'boolean',
                    }),
                    'href?': 'unknown | null',
                    'plain_text?': 'string',
                    'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                    'type?': 'string',
                  }),
                ).array(),
                'type?': 'string',
              }),
              'Publisher?': type({
                'id?': 'string',
                'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                'type?': 'string',
              }),
              'Publishing/Release Date?': type({
                'date?': type({
                  'end?': 'unknown | null',
                  'start?': 'string',
                  'time_zone?': 'unknown | null',
                }),
                'id?': 'string',
                'type?': 'string',
              }),
              'Read?': type({ 'checkbox?': 'boolean', 'id?': 'string', 'type?': 'string' }),
              'Score /5?': type({
                'id?': 'string',
                'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                'type?': 'string',
              }),
              'Status?': type({
                'id?': 'string',
                'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                'type?': 'string',
              }),
              'Summary?': type({ 'id?': 'string', 'rich_text?': 'unknown[]', 'type?': 'string' }),
              'Type?': type({
                'id?': 'string',
                'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                'type?': 'string',
              }),
            }),
            'url?': 'string',
          }),
        ).array(),
      }),
    ),
  getV1PagesId: oc
    .route({
      method: 'GET',
      path: '/v1/pages/{id}',
      tags: ['Pages'],
      summary: 'Retrieve a Page',
      description:
        'Retrieves a Page object using the ID in the request path. This endpoint exposes page properties, not page content. ',
      successDescription: '200 Success - Retrieve a Page',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'archived?': 'boolean',
        'cover?': 'unknown | null',
        'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'created_time?': 'string',
        'icon?': type({ 'emoji?': 'string', 'type?': 'string' }),
        'id?': 'string',
        'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'last_edited_time?': 'string',
        'object?': 'string',
        'parent?': type({ 'page_id?': 'string', 'type?': 'string' }),
        'properties?': type({
          'title?': type({
            'id?': 'string',
            'title?': type(
              type({
                'annotations?': type({
                  'bold?': 'boolean',
                  'code?': 'boolean',
                  'color?': 'string',
                  'italic?': 'boolean',
                  'strikethrough?': 'boolean',
                  'underline?': 'boolean',
                }),
                'href?': 'unknown | null',
                'plain_text?': 'string',
                'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                'type?': 'string',
              }),
            ).array(),
            'type?': 'string',
          }),
        }),
        'url?': 'string',
      }),
    ),
  patchV1PagesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/pages/{id}',
      tags: ['Pages'],
      summary: 'Update Page properties ',
      description:
        'Updates a page by setting the values of any properties specified in the JSON body of the request. Properties not updated via parameters will remain unchanged. ',
      successDescription: '200 Success - Update Page properties',
    })
    .input(
      type({
        id: type('string'),
        'properties?': type({ 'Status?': type({ 'select?': type({ 'name?': 'string' }) }) }),
      }),
    )
    .output(
      type({
        'archived?': 'boolean',
        'created_time?': 'string',
        'id?': 'string',
        'last_edited_time?': 'string',
        'object?': 'string',
        'parent?': type({ 'database_id?': 'string', 'type?': 'string' }),
        'properties?': type({
          'Author?': type({
            'id?': 'string',
            'multi_select?': type(
              type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            ).array(),
            'type?': 'string',
          }),
          'Link?': type({ 'id?': 'string', 'type?': 'string', 'url?': 'string' }),
          'Name?': type({
            'id?': 'string',
            'title?': type(
              type({
                'annotations?': type({
                  'bold?': 'boolean',
                  'code?': 'boolean',
                  'color?': 'string',
                  'italic?': 'boolean',
                  'strikethrough?': 'boolean',
                  'underline?': 'boolean',
                }),
                'href?': 'unknown | null',
                'plain_text?': 'string',
                'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                'type?': 'string',
              }),
            ).array(),
            'type?': 'string',
          }),
          'Publisher?': type({
            'id?': 'string',
            'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            'type?': 'string',
          }),
          'Publishing/Release Date?': type({
            'date?': type({ 'end?': 'unknown | null', 'start?': 'string' }),
            'id?': 'string',
            'type?': 'string',
          }),
          'Read?': type({ 'checkbox?': 'boolean', 'id?': 'string', 'type?': 'string' }),
          'Score /5?': type({
            'id?': 'string',
            'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            'type?': 'string',
          }),
          'Status?': type({
            'id?': 'string',
            'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            'type?': 'string',
          }),
          'Summary?': type({
            'id?': 'string',
            'rich_text?': type(
              type({
                'annotations?': type({
                  'bold?': 'boolean',
                  'code?': 'boolean',
                  'color?': 'string',
                  'italic?': 'boolean',
                  'strikethrough?': 'boolean',
                  'underline?': 'boolean',
                }),
                'href?': 'unknown | null',
                'plain_text?': 'string',
                'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                'type?': 'string',
              }),
            ).array(),
            'type?': 'string',
          }),
          'Type?': type({
            'id?': 'string',
            'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            'type?': 'string',
          }),
        }),
      }),
    ),
  getV1PagesPageIdPropertiesPropertyId: oc
    .route({
      method: 'GET',
      path: '/v1/pages/{page_id}/properties/{property_id}',
      tags: ['Pages'],
      summary: 'Retrieve a Page Property Item',
      description: 'Retrieve a Page Property Item',
      successDescription: '200 Success - Retrieve a Page Property Item',
    })
    .input(type({ page_id: type('string'), property_id: type('string') }))
    .output(
      type({
        'object?': 'string',
        'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
        'type?': 'string',
      }),
    ),
  getV1UsersId: oc
    .route({
      method: 'GET',
      path: '/v1/users/{id}',
      tags: ['Users'],
      summary: 'Retrieve a user',
      description: 'Retrieve a user object using the ID specified in the request path.',
      successDescription: '200 Success - Retrieve a user',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'avatar_url?': 'unknown | null',
        'id?': 'string',
        'name?': 'string',
        'object?': 'string',
        'person?': type({ 'email?': 'string' }),
        'type?': 'string',
      }),
    ),
}
