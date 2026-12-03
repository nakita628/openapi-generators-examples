import { os } from '@orpc/server'
import * as z from 'zod'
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
      offset: z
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
    z.object({
      data: z.array(PermissionsSchema).exactOptional(),
      meta: MetadataSchema.exactOptional(),
    }),
  )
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
    z.object({
      collection: z
        .string()
        .meta({
          description: 'What collection this permission applies to.',
          examples: ['customers'],
        })
        .exactOptional(),
      comment: z
        .enum(['none', 'create', 'update', 'full'])
        .meta({ description: 'If the user can post comments.' })
        .exactOptional(),
      create: z
        .enum(['none', 'full'])
        .meta({ description: 'If the user can create items.' })
        .exactOptional(),
      delete: z
        .enum(['none', 'mine', 'role', 'full'])
        .meta({ description: 'If the user can update items.' })
        .exactOptional(),
      explain: z
        .enum(['none', 'create', 'update', 'always'])
        .meta({
          description: 'If the user is required to leave a comment explaining what was changed.',
        })
        .exactOptional(),
      read: z
        .enum(['none', 'mine', 'role', 'full'])
        .meta({ description: 'If the user can read items.' })
        .exactOptional(),
      role: z
        .int()
        .meta({
          description: 'Unique identifier of the role this permission applies to.',
          examples: [3],
        })
        .exactOptional(),
      read_field_blacklist: z
        .array(z.string())
        .meta({
          description: 'Explicitly denies read access for specific fields.',
          examples: [['featured_image']],
        })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'What status this permission applies to.' })
        .exactOptional(),
      status_blacklist: z
        .array(z.string())
        .meta({ description: 'Explicitly denies specific statuses to be used.' })
        .exactOptional(),
      update: z
        .enum(['none', 'mine', 'role', 'full'])
        .meta({ description: 'If the user can update items.' })
        .exactOptional(),
      write_field_blacklist: z
        .array(z.string())
        .meta({ description: 'Explicitly denies write access for specific fields.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PermissionsSchema.exactOptional() }))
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
          collection: z
            .string()
            .meta({
              description: 'What collection this permission applies to.',
              examples: ['customers'],
            })
            .exactOptional(),
          comment: z
            .enum(['none', 'create', 'update', 'full'])
            .meta({ description: 'If the user can post comments.' })
            .exactOptional(),
          create: z
            .enum(['none', 'full'])
            .meta({ description: 'If the user can create items.' })
            .exactOptional(),
          delete: z
            .enum(['none', 'mine', 'role', 'full'])
            .meta({ description: 'If the user can update items.' })
            .exactOptional(),
          explain: z
            .enum(['none', 'create', 'update', 'always'])
            .meta({
              description:
                'If the user is required to leave a comment explaining what was changed.',
            })
            .exactOptional(),
          read: z
            .enum(['none', 'mine', 'role', 'full'])
            .meta({ description: 'If the user can read items.' })
            .exactOptional(),
          role: z
            .int()
            .meta({
              description: 'Unique identifier of the role this permission applies to.',
              examples: [3],
            })
            .exactOptional(),
          read_field_blacklist: z
            .array(z.string())
            .meta({
              description: 'Explicitly denies read access for specific fields.',
              examples: [['featured_image']],
            })
            .exactOptional(),
          status: z
            .string()
            .meta({ description: 'What status this permission applies to.' })
            .exactOptional(),
          status_blacklist: z
            .array(z.string())
            .meta({ description: 'Explicitly denies specific statuses to be used.' })
            .exactOptional(),
          update: z
            .enum(['none', 'mine', 'role', 'full'])
            .meta({ description: 'If the user can update items.' })
            .exactOptional(),
          write_field_blacklist: z
            .array(z.string())
            .meta({ description: 'Explicitly denies write access for specific fields.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(PermissionsSchema).exactOptional() }))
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
  .output(z.object({ data: z.array(PermissionsSchema).exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .output(z.object({ data: PermissionsSchema.exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
      collection: z
        .object({})
        .meta({ description: 'What collection this permission applies to.' })
        .exactOptional(),
      comment: z
        .enum(['none', 'create', 'update'])
        .meta({ description: 'If the user can post comments. `full`.' })
        .exactOptional(),
      create: z
        .enum(['none', 'full'])
        .meta({ description: 'If the user can create items.' })
        .exactOptional(),
      delete: z
        .enum(['none', 'mine', 'role', 'full'])
        .meta({ description: 'If the user can update items.' })
        .exactOptional(),
      explain: z
        .enum(['none', 'create', 'update', 'always'])
        .meta({
          description: 'If the user is required to leave a comment explaining what was changed.',
        })
        .exactOptional(),
      read: z
        .enum(['none', 'mine', 'role', 'full'])
        .meta({ description: 'If the user can read items.' })
        .exactOptional(),
      read_field_blacklist: z
        .object({})
        .meta({ description: 'Explicitly denies read access for specific fields.' })
        .exactOptional(),
      role: z
        .object({})
        .meta({ description: 'Unique identifier of the role this permission applies to.' })
        .exactOptional(),
      status: z
        .object({})
        .meta({ description: 'What status this permission applies to.' })
        .exactOptional(),
      status_blacklist: z
        .object({})
        .meta({ description: 'Explicitly denies specific statuses to be used.' })
        .exactOptional(),
      update: z
        .enum(['none', 'mine', 'role', 'full'])
        .meta({ description: 'If the user can update items.' })
        .exactOptional(),
      write_field_blacklist: z
        .object({})
        .meta({ description: 'Explicitly denies write access for specific fields.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PermissionsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
