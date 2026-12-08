import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CollectionResponsePublicFolderForwardPagingSchema,
  CollectionResponsePublicTemplateForwardPagingSchema,
  PublicTemplateInputSchema,
  PublicTemplateSchema,
} from '../components'

export const getAutomationEmailTemplates202609 = os
  .route({
    method: 'GET',
    path: '/automation/email-templates/2026-09',
    tags: ['Basic'],
    summary: 'List templates',
    description:
      'Retrieve a list of email templates available in the HubSpot account. This endpoint supports pagination to navigate through large sets of templates. Use this endpoint to access and manage your email templates efficiently. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicTemplateForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationEmailTemplates202609 = os
  .route({
    method: 'POST',
    path: '/automation/email-templates/2026-09',
    tags: ['Basic'],
    summary: 'Create',
    description:
      "Create a new email template in your HubSpot account. This endpoint allows you to define the template's name, subject, body, and optionally assign it to a folder. The request must include the template's body and name. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ",
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(PublicTemplateInputSchema)
  .output(PublicTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationEmailTemplates202609Folders = os
  .route({
    method: 'GET',
    path: '/automation/email-templates/2026-09/folders',
    tags: ['Basic'],
    summary: 'List folders',
    description:
      'Retrieve a list of email template folders available in your HubSpot account. This endpoint supports pagination to navigate through large sets of folders. Use this endpoint to organize and manage your email templates efficiently. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicFolderForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationEmailTemplates202609TemplateId = os
  .route({
    method: 'GET',
    path: '/automation/email-templates/2026-09/{templateId}',
    tags: ['Basic'],
    summary: 'Retrieve template',
    description:
      'Retrieve a specific email template by its unique identifier. This endpoint allows you to access the details of an email template, which can be useful for reviewing or managing your email automation strategies. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      templateId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .output(PublicTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAutomationEmailTemplates202609TemplateId = os
  .route({
    method: 'PATCH',
    path: '/automation/email-templates/2026-09/{templateId}',
    tags: ['Basic'],
    summary: 'Update template',
    description:
      "Update an existing email template in your HubSpot account. This endpoint allows you to modify the template's properties such as name, subject, body, and folderId. Ensure that the templateId provided corresponds to an existing template. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      templateId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      body: z
        .string()
        .meta({
          description: 'An object representing the body content of the email template.',
          examples: [null],
        })
        .exactOptional(),
      folderId: z
        .string()
        .meta({
          description:
            'An object representing the identifier of the folder where the email template is stored.',
          examples: [null],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'An object representing the name of the email template.',
          examples: [null],
        })
        .exactOptional(),
      subject: z
        .string()
        .meta({
          description: 'An object representing the subject line of the email template.',
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(PublicTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
