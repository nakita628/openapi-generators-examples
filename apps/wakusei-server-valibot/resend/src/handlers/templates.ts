import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Remove an existing template',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The name of the template.'))),
      alias: v.optional(v.pipe(v.string(), v.description('The alias of the template.'))),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
          ),
        ),
      ),
      subject: v.optional(v.pipe(v.string(), v.description('Email subject.'))),
      reply_to: v.optional(v.pipe(v.array(v.string()), v.description('Reply-to email addresses.'))),
      html: v.optional(v.pipe(v.string(), v.description('The HTML version of the template.'))),
      text: v.optional(
        v.pipe(v.string(), v.description('The plain text version of the template.')),
      ),
      variables: v.optional(v.array(TemplateVariableInputSchema)),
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
  .input(v.object({ id: v.string() }))
  .output(PublishTemplateResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesIdDuplicate = os
  .route({
    method: 'POST',
    path: '/templates/{id}/duplicate',
    tags: ['Templates'],
    summary: 'Duplicate a template',
  })
  .input(v.object({ id: v.string() }))
  .output(DuplicateTemplateResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
