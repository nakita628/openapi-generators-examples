import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Remove an existing template',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      name: z.string().meta({ description: 'The name of the template.' }).exactOptional(),
      alias: z.string().meta({ description: 'The alias of the template.' }).exactOptional(),
      from: z
        .string()
        .meta({
          description:
            'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
        })
        .exactOptional(),
      subject: z.string().meta({ description: 'Email subject.' }).exactOptional(),
      reply_to: z
        .array(z.string())
        .meta({ description: 'Reply-to email addresses.' })
        .exactOptional(),
      html: z.string().meta({ description: 'The HTML version of the template.' }).exactOptional(),
      text: z
        .string()
        .meta({ description: 'The plain text version of the template.' })
        .exactOptional(),
      variables: z.array(TemplateVariableInputSchema).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(PublishTemplateResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesIdDuplicate = os
  .route({
    method: 'POST',
    path: '/templates/{id}/duplicate',
    tags: ['Templates'],
    summary: 'Duplicate a template',
  })
  .input(z.object({ id: z.string() }))
  .output(DuplicateTemplateResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
