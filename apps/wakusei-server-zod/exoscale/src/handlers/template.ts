import { os } from '@orpc/server'
import * as z from 'zod'
import { OperationSchema, TemplateSchema, ZoneSchema } from '../components'

export const getTemplateId = os
  .route({
    method: 'GET',
    path: '/template/{id}',
    tags: ['template'],
    summary: 'Retrieve Template details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid(), 'target-zone': ZoneSchema }))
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
    z.object({
      id: z.uuid(),
      name: z.string().min(1).max(255).meta({ description: 'Template name' }).exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Template Description' })
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      visibility: z.enum(['private', 'public']).exactOptional(),
      family: z.string().exactOptional(),
    }),
  )
  .output(z.object({ templates: z.array(TemplateSchema).exactOptional() }))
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
    z.object({
      'application-consistent-snapshot-enabled': z
        .boolean()
        .meta({ description: 'Template with support for Application Consistent Snapshots' })
        .exactOptional(),
      maintainer: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'Template maintainer' })
        .exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Template description' })
        .exactOptional(),
      'ssh-key-enabled': z.boolean().meta({ description: 'Enable SSH key-based login' }),
      name: z.string().min(1).max(255).meta({ description: 'Template name' }),
      'default-user': z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'Template default user' })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().positive())
        .meta({ description: 'Template size' })
        .exactOptional(),
      'password-enabled': z.boolean().meta({ description: 'Enable password-based login' }),
      build: z.string().min(1).max(255).meta({ description: 'Template build' }).exactOptional(),
      checksum: z.string().min(1).meta({ description: 'Template MD5 checksum' }),
      'boot-mode': z
        .enum(['legacy', 'uefi'])
        .meta({ description: 'Boot mode (default: legacy)' })
        .exactOptional(),
      url: z.string().min(1).meta({ description: 'Template source URL' }),
      version: z.string().min(1).max(255).meta({ description: 'Template version' }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
