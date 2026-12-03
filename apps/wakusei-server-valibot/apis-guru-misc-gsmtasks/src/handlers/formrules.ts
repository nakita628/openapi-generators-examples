import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFormrules = os
  .route({ method: 'GET', path: '/formrules/', tags: ['formrules'] })
  .input(
    v.object({
      account: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFormrules = os
  .route({ method: 'POST', path: '/formrules/', tags: ['formrules'], successStatus: 201 })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.pipe(v.string(), v.url()),
      edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      is_active: v.optional(v.boolean()),
      name: v.pipe(v.string(), v.maxCodePoints(50)),
      pdf_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
      rules: v.record(v.string(), v.any()),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      view_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormrulesId = os
  .route({ method: 'GET', path: '/formrules/{id}/', tags: ['formrules'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFormrulesId = os
  .route({ method: 'PUT', path: '/formrules/{id}/', tags: ['formrules'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.pipe(v.string(), v.url()),
      edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
      is_active: v.optional(v.boolean()),
      name: v.pipe(v.string(), v.maxCodePoints(50)),
      pdf_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
      rules: v.record(v.string(), v.any()),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      view_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFormrulesId = os
  .route({
    method: 'DELETE',
    path: '/formrules/{id}/',
    tags: ['formrules'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFormrulesId = os
  .route({ method: 'PATCH', path: '/formrules/{id}/', tags: ['formrules'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.optional(v.pipe(v.string(), v.url())),
      edit_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
      is_active: v.optional(v.boolean()),
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
      pdf_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
      rules: v.optional(v.record(v.string(), v.any())),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      view_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
