import { os } from '@orpc/server'
import * as v from 'valibot'
import { OperationSchema, TemplateSchema, ZoneSchema } from '../components'

export const getTemplateId = os
  .route({
    method: 'GET',
    path: '/template/{id}',
    tags: ['template'],
    summary: 'Retrieve Template details',
    successDescription: '200',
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
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplateId = os
  .route({
    method: 'POST',
    path: '/template/{id}',
    tags: ['template'],
    summary: 'Copy a Template from a zone to another',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'target-zone': ZoneSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplateId = os
  .route({
    method: 'PUT',
    path: '/template/{id}',
    tags: ['template'],
    summary: 'Update template attributes',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template name'),
        ),
      ),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Template Description')),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplateId = os
  .route({
    method: 'DELETE',
    path: '/template/{id}',
    tags: ['template'],
    summary: 'Delete a Template',
    successDescription: '200',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplate = os
  .route({
    method: 'GET',
    path: '/template',
    tags: ['template'],
    summary: 'List Templates',
    successDescription: '200',
  })
  .input(
    v.object({
      visibility: v.optional(v.picklist(['private', 'public'])),
      family: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ templates: v.array(TemplateSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplate = os
  .route({
    method: 'POST',
    path: '/template',
    tags: ['template'],
    summary: 'Register a Template',
    successDescription: '200',
  })
  .input(
    v.object({
      'application-consistent-snapshot-enabled': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Template with support for Application Consistent Snapshots'),
        ),
      ),
      maintainer: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template maintainer'),
        ),
      ),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Template description')),
      ),
      'ssh-key-enabled': v.pipe(v.boolean(), v.description('Enable SSH key-based login')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template name'),
      ),
      'default-user': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template default user'),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description('Template size'),
        ),
      ),
      'password-enabled': v.pipe(v.boolean(), v.description('Enable password-based login')),
      build: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template build'),
        ),
      ),
      checksum: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Template MD5 checksum'),
      ),
      'boot-mode': v.optional(
        v.pipe(v.picklist(['legacy', 'uefi']), v.description('Boot mode (default: legacy)')),
      ),
      url: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Template source URL')),
      version: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template version'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
