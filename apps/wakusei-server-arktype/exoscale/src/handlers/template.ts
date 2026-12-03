import { os } from '@orpc/server'
import { type } from 'arktype'
import { OperationSchema, TemplateSchema, ZoneSchema } from '../components'

export const getTemplateId = os
  .route({
    method: 'GET',
    path: '/template/{id}',
    tags: ['template'],
    summary: 'Retrieve Template details',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid'), 'target-zone': ZoneSchema }))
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
    type({
      id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template Description'),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ 'visibility?': type("'private' | 'public'"), 'family?': type('string') }))
  .output(type({ 'templates?': type(TemplateSchema).array() }))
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
    type({
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Template with support for Application Consistent Snapshots',
      ),
      'maintainer?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template maintainer'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template description'),
      'ssh-key-enabled': type('boolean').describe('Enable SSH key-based login'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template name'),
      'default-user?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template default user'),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Template size'),
      'password-enabled': type('boolean').describe('Enable password-based login'),
      'build?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template build'),
      checksum: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Template MD5 checksum'),
      'boot-mode?': type("'legacy' | 'uefi'").describe('Boot mode (default: legacy)'),
      url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Template source URL'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template version'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
