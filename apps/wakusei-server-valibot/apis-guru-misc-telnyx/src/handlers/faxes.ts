import { os } from '@orpc/server'
import * as v from 'valibot'
import { FaxSchema, SendFaxRequestSchema } from '../components'

export const getFaxes = os
  .route({
    method: 'GET',
    path: '/faxes',
    tags: ['Programmable Fax Commands'],
    summary: 'View a list of faxes',
    successDescription: 'List faxes response',
  })
  .input(
    v.object({
      'filter[created_at][gte]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
        ),
      ),
      'filter[created_at][gt]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
        ),
      ),
      'filter[created_at][lte]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
        ),
      ),
      'filter[created_at][lt]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
        ),
      ),
      'filter[direction][eq]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['inbound'] })),
      ),
      'filter[from][eq]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['+13127367276'] })),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(FaxSchema),
        meta: v.pipe(
          v.object({}),
          v.metadata({
            examples: [{ page_number: 2, page_size: 1, total_pages: 3, total_results: 3 }],
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxes = os
  .route({
    method: 'POST',
    path: '/faxes',
    tags: ['Programmable Fax Commands'],
    summary: 'Send a fax',
    successStatus: 202,
    successDescription: 'Send fax response',
  })
  .input(SendFaxRequestSchema)
  .output(v.partial(v.object({ data: FaxSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxesId = os
  .route({
    method: 'GET',
    path: '/faxes/{id}',
    tags: ['Programmable Fax Commands'],
    summary: 'View a fax',
    successDescription: 'Get fax response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: FaxSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFaxesId = os
  .route({
    method: 'DELETE',
    path: '/faxes/{id}',
    tags: ['Programmable Fax Commands'],
    summary: 'Delete a fax',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxesIdActionsRefresh = os
  .route({
    method: 'POST',
    path: '/faxes/{id}/actions/refresh',
    tags: ['Programmable Fax Commands'],
    summary: 'Refresh a fax',
    description: "Refreshes the inbound fax's media_url when it has expired",
    successDescription: 'Refresh fax response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(v.object({ result: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
      v.metadata({ examples: [{ data: { result: 'ok' } }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
