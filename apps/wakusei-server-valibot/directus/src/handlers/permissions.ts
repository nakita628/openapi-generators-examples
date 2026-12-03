import { os } from '@orpc/server'
import * as v from 'valibot'
import { MetadataSchema, PermissionsSchema } from '../components'

export const getPermissions = os
  .route({
    method: 'GET',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'List Permissions',
    description: 'List all permissions.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      aggregate: v.optional(
        v.partial(
          v.object({
            count: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            countDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sum: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sumDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avg: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avgDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            min: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            max: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
          }),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deep: v.optional(v.object({})),
      alias: v.optional(v.object({})),
      export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      meta: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['total_count', 'filter_count'])),
          ),
        ]),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PermissionsSchema), meta: MetadataSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissions = os
  .route({
    method: 'POST',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'Create a Permission',
    description: 'Create a new permission.',
    successDescription: 'Successful request',
  })
  .input(
    v.partial(
      v.object({
        collection: v.pipe(
          v.string(),
          v.description('What collection this permission applies to.'),
          v.metadata({ examples: ['customers'] }),
        ),
        comment: v.pipe(
          v.picklist(['none', 'create', 'update', 'full']),
          v.description('If the user can post comments.'),
        ),
        create: v.pipe(
          v.picklist(['none', 'full']),
          v.description('If the user can create items.'),
        ),
        delete: v.pipe(
          v.picklist(['none', 'mine', 'role', 'full']),
          v.description('If the user can update items.'),
        ),
        explain: v.pipe(
          v.picklist(['none', 'create', 'update', 'always']),
          v.description('If the user is required to leave a comment explaining what was changed.'),
        ),
        read: v.pipe(
          v.picklist(['none', 'mine', 'role', 'full']),
          v.description('If the user can read items.'),
        ),
        role: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the role this permission applies to.'),
          v.metadata({ examples: [3] }),
        ),
        read_field_blacklist: v.pipe(
          v.array(v.string()),
          v.description('Explicitly denies read access for specific fields.'),
          v.metadata({ examples: [['featured_image']] }),
        ),
        status: v.pipe(v.string(), v.description('What status this permission applies to.')),
        status_blacklist: v.pipe(
          v.array(v.string()),
          v.description('Explicitly denies specific statuses to be used.'),
        ),
        update: v.pipe(
          v.picklist(['none', 'mine', 'role', 'full']),
          v.description('If the user can update items.'),
        ),
        write_field_blacklist: v.pipe(
          v.array(v.string()),
          v.description('Explicitly denies write access for specific fields.'),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ data: PermissionsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissions = os
  .route({
    method: 'DELETE',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'Delete Multiple Permissions',
    description: 'Delete multiple existing permissions.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPermissions = os
  .route({
    method: 'PATCH',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'Update Multiple Permissions',
    description: 'Update multiple permissions at the same time.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-1),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      keys: v.optional(v.array(v.string())),
      data: v.optional(
        v.partial(
          v.object({
            collection: v.pipe(
              v.string(),
              v.description('What collection this permission applies to.'),
              v.metadata({ examples: ['customers'] }),
            ),
            comment: v.pipe(
              v.picklist(['none', 'create', 'update', 'full']),
              v.description('If the user can post comments.'),
            ),
            create: v.pipe(
              v.picklist(['none', 'full']),
              v.description('If the user can create items.'),
            ),
            delete: v.pipe(
              v.picklist(['none', 'mine', 'role', 'full']),
              v.description('If the user can update items.'),
            ),
            explain: v.pipe(
              v.picklist(['none', 'create', 'update', 'always']),
              v.description(
                'If the user is required to leave a comment explaining what was changed.',
              ),
            ),
            read: v.pipe(
              v.picklist(['none', 'mine', 'role', 'full']),
              v.description('If the user can read items.'),
            ),
            role: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the role this permission applies to.'),
              v.metadata({ examples: [3] }),
            ),
            read_field_blacklist: v.pipe(
              v.array(v.string()),
              v.description('Explicitly denies read access for specific fields.'),
              v.metadata({ examples: [['featured_image']] }),
            ),
            status: v.pipe(v.string(), v.description('What status this permission applies to.')),
            status_blacklist: v.pipe(
              v.array(v.string()),
              v.description('Explicitly denies specific statuses to be used.'),
            ),
            update: v.pipe(
              v.picklist(['none', 'mine', 'role', 'full']),
              v.description('If the user can update items.'),
            ),
            write_field_blacklist: v.pipe(
              v.array(v.string()),
              v.description('Explicitly denies write access for specific fields.'),
            ),
          }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PermissionsSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionsMe = os
  .route({
    method: 'GET',
    path: '/permissions/me',
    tags: ['Permissions'],
    summary: 'List My Permissions',
    description: 'List the permissions that apply to the current user.',
    successDescription: 'Successful request',
  })
  .output(v.partial(v.object({ data: v.array(PermissionsSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionsId = os
  .route({
    method: 'GET',
    path: '/permissions/{id}',
    tags: ['Permissions'],
    summary: 'Retrieve a Permission',
    description: 'Retrieve a single permissions object by unique identifier.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PermissionsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissionsId = os
  .route({
    method: 'DELETE',
    path: '/permissions/{id}',
    tags: ['Permissions'],
    summary: 'Delete a Permission',
    description: 'Delete an existing permission',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPermissionsId = os
  .route({
    method: 'PATCH',
    path: '/permissions/{id}',
    tags: ['Permissions'],
    summary: 'Update a Permission',
    description: 'Update an existing permission',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      collection: v.optional(
        v.pipe(v.object({}), v.description('What collection this permission applies to.')),
      ),
      comment: v.optional(
        v.pipe(
          v.picklist(['none', 'create', 'update']),
          v.description('If the user can post comments. `full`.'),
        ),
      ),
      create: v.optional(
        v.pipe(v.picklist(['none', 'full']), v.description('If the user can create items.')),
      ),
      delete: v.optional(
        v.pipe(
          v.picklist(['none', 'mine', 'role', 'full']),
          v.description('If the user can update items.'),
        ),
      ),
      explain: v.optional(
        v.pipe(
          v.picklist(['none', 'create', 'update', 'always']),
          v.description('If the user is required to leave a comment explaining what was changed.'),
        ),
      ),
      read: v.optional(
        v.pipe(
          v.picklist(['none', 'mine', 'role', 'full']),
          v.description('If the user can read items.'),
        ),
      ),
      read_field_blacklist: v.optional(
        v.pipe(v.object({}), v.description('Explicitly denies read access for specific fields.')),
      ),
      role: v.optional(
        v.pipe(
          v.object({}),
          v.description('Unique identifier of the role this permission applies to.'),
        ),
      ),
      status: v.optional(
        v.pipe(v.object({}), v.description('What status this permission applies to.')),
      ),
      status_blacklist: v.optional(
        v.pipe(v.object({}), v.description('Explicitly denies specific statuses to be used.')),
      ),
      update: v.optional(
        v.pipe(
          v.picklist(['none', 'mine', 'role', 'full']),
          v.description('If the user can update items.'),
        ),
      ),
      write_field_blacklist: v.optional(
        v.pipe(v.object({}), v.description('Explicitly denies write access for specific fields.')),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PermissionsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
