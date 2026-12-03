import { os } from '@orpc/server'
import * as v from 'valibot'
import { MetadataSchema, RolesSchema } from '../components'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['Roles'],
    summary: 'List Roles',
    description: 'List the roles.',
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
  .output(v.partial(v.object({ data: v.array(RolesSchema), meta: MetadataSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoles = os
  .route({
    method: 'POST',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Create a Role',
    description: 'Create a new role.',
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
      description: v.optional(v.pipe(v.string(), v.description('Description of the role.'))),
      enforce_tfa: v.optional(
        v.pipe(v.boolean(), v.description('Whether or not this role enforces the use of 2FA.')),
      ),
      external_id: v.optional(
        v.pipe(v.string(), v.description('ID used with external services in SCIM.')),
      ),
      ip_access: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          ),
        ),
      ),
      module_listing: v.optional(
        v.pipe(
          v.string(),
          v.description('Custom override for the admin app module bar navigation.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the role.'),
          v.metadata({ examples: ['Interns'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: RolesSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoles = os
  .route({
    method: 'DELETE',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Delete Multiple Roles',
    description: 'Delete multiple existing roles.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoles = os
  .route({
    method: 'PATCH',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Update Multiple Roles',
    description: 'Update multiple roles at the same time.',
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
            description: v.pipe(v.string(), v.description('Description of the role.')),
            enforce_tfa: v.pipe(
              v.boolean(),
              v.description('Whether or not this role enforces the use of 2FA.'),
            ),
            external_id: v.pipe(
              v.string(),
              v.description('ID used with external services in SCIM.'),
            ),
            ip_access: v.pipe(
              v.array(v.string()),
              v.description(
                'Array of IP addresses that are allowed to connect to the API as a user of this role.',
              ),
            ),
            module_listing: v.pipe(
              v.string(),
              v.description('Custom override for the admin app module bar navigation.'),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the role.'),
              v.metadata({ examples: ['Interns'] }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(RolesSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesId = os
  .route({
    method: 'GET',
    path: '/roles/{id}',
    tags: ['Roles'],
    summary: 'Retrieve a Role',
    description: 'Retrieve a single role by unique identifier.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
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
  .output(v.partial(v.object({ data: RolesSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesId = os
  .route({
    method: 'DELETE',
    path: '/roles/{id}',
    tags: ['Roles'],
    summary: 'Delete a Role',
    description: 'Delete an existing role',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRolesId = os
  .route({
    method: 'PATCH',
    path: '/roles/{id}',
    tags: ['Roles'],
    summary: 'Update a Role',
    description: 'Update an existing role',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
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
      description: v.optional(v.pipe(v.string(), v.description('Description of the role.'))),
      enforce_tfa: v.optional(
        v.pipe(v.boolean(), v.description('Whether or not this role enforces the use of 2FA.')),
      ),
      external_id: v.optional(
        v.pipe(v.string(), v.description('ID used with external services in SCIM.')),
      ),
      ip_access: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          ),
        ),
      ),
      module_listing: v.optional(
        v.pipe(
          v.string(),
          v.description('Custom override for the admin app module bar navigation.'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of the role.'))),
    }),
  )
  .output(v.partial(v.object({ data: RolesSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
