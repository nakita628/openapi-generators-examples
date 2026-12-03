import { os } from '@orpc/server'
import * as v from 'valibot'
import { NestedAddressSchema } from '../components'

export const getUsers = os
  .route({ method: 'GET', path: '/users/', tags: ['users'] })
  .input(
    v.object({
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
      format: v.optional(v.picklist(['json', 'xml'])),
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

export const postUsers = os
  .route({ method: 'POST', path: '/users/', tags: ['users'] })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xml'])),
      address: v.optional(NestedAddressSchema),
      display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      email: v.pipe(v.string(), v.email()),
      first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
      password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({ method: 'GET', path: '/users/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({ method: 'PUT', path: '/users/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
      address: v.optional(NestedAddressSchema),
      display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      email: v.pipe(v.string(), v.email()),
      first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
      last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
      phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({ method: 'DELETE', path: '/users/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersId = os
  .route({ method: 'PATCH', path: '/users/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
      address: v.optional(NestedAddressSchema),
      display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      email: v.optional(v.pipe(v.string(), v.email())),
      first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
      last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
      phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdActivate = os
  .route({ method: 'POST', path: '/users/{id}/activate/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
      password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      token: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ writeOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdOnDuty = os
  .route({ method: 'GET', path: '/users/{id}/on_duty/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdOnDuty = os
  .route({ method: 'PUT', path: '/users/{id}/on_duty/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
      account: v.pipe(v.string(), v.url()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdOnDuty = os
  .route({ method: 'DELETE', path: '/users/{id}/on_duty/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
