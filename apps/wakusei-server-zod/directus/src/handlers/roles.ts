import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      aggregate: z
        .object({
          count: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          countDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sum: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sumDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avg: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avgDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          min: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          max: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
        })
        .exactOptional(),
      groupBy: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      deep: z.object({}).exactOptional(),
      alias: z.object({}).exactOptional(),
      export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
      backlink: z.stringbool().default(true).exactOptional(),
      meta: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['total_count', 'filter_count'])),
          ),
        ])
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(RolesSchema).exactOptional(), meta: MetadataSchema.exactOptional() }),
  )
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
      enforce_tfa: z
        .boolean()
        .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
        .exactOptional(),
      external_id: z
        .string()
        .meta({ description: 'ID used with external services in SCIM.' })
        .exactOptional(),
      ip_access: z
        .array(z.string())
        .meta({
          description:
            'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        })
        .exactOptional(),
      module_listing: z
        .string()
        .meta({ description: 'Custom override for the admin app module bar navigation.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the role.', examples: ['Interns'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RolesSchema.exactOptional() }))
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      keys: z.array(z.string()).exactOptional(),
      data: z
        .object({
          description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
          enforce_tfa: z
            .boolean()
            .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
            .exactOptional(),
          external_id: z
            .string()
            .meta({ description: 'ID used with external services in SCIM.' })
            .exactOptional(),
          ip_access: z
            .array(z.string())
            .meta({
              description:
                'Array of IP addresses that are allowed to connect to the API as a user of this role.',
            })
            .exactOptional(),
          module_listing: z
            .string()
            .meta({ description: 'Custom override for the admin app module bar navigation.' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name of the role.', examples: ['Interns'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(RolesSchema).exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RolesSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }))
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
    z.object({
      id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
      enforce_tfa: z
        .boolean()
        .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
        .exactOptional(),
      external_id: z
        .string()
        .meta({ description: 'ID used with external services in SCIM.' })
        .exactOptional(),
      ip_access: z
        .array(z.string())
        .meta({
          description:
            'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        })
        .exactOptional(),
      module_listing: z
        .string()
        .meta({ description: 'Custom override for the admin app module bar navigation.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
    }),
  )
  .output(z.object({ data: RolesSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
