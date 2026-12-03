import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateTemplateRequestSchema,
  CreateTemplateResponseSuccessSchema,
  DuplicateTemplateResponseSuccessSchema,
  ListTemplatesResponseSuccessSchema,
  PublishTemplateResponseSuccessSchema,
  RemoveTemplateResponseSuccessSchema,
  TemplateSchema,
  TemplateVariableInputSchema,
  UpdateTemplateResponseSuccessSchema,
} from '../components'

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    tags: ['Templates'],
    summary: 'Retrieve a list of templates',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListTemplatesResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplates = os
  .route({
    method: 'POST',
    path: '/templates',
    tags: ['Templates'],
    summary: 'Create a template',
    successStatus: 201,
  })
  .input(CreateTemplateRequestSchema)
  .output(CreateTemplateResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesId = os
  .route({
    method: 'GET',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Retrieve a single template',
  })
  .input(type({ id: type('string') }))
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Remove an existing template',
  })
  .input(type({ id: type('string') }))
  .output(RemoveTemplateResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTemplatesId = os
  .route({
    method: 'PATCH',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Update an existing template',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string').describe('The name of the template.'),
      'alias?': type('string').describe('The alias of the template.'),
      'from?': type('string').describe(
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
      ),
      'subject?': type('string').describe('Email subject.'),
      'reply_to?': type('string[]').describe('Reply-to email addresses.'),
      'html?': type('string').describe('The HTML version of the template.'),
      'text?': type('string').describe('The plain text version of the template.'),
      'variables?': type(TemplateVariableInputSchema).array(),
    }),
  )
  .output(UpdateTemplateResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesIdPublish = os
  .route({
    method: 'POST',
    path: '/templates/{id}/publish',
    tags: ['Templates'],
    summary: 'Publish a template',
  })
  .input(type({ id: type('string') }))
  .output(PublishTemplateResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesIdDuplicate = os
  .route({
    method: 'POST',
    path: '/templates/{id}/duplicate',
    tags: ['Templates'],
    summary: 'Duplicate a template',
  })
  .input(type({ id: type('string') }))
  .output(DuplicateTemplateResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
