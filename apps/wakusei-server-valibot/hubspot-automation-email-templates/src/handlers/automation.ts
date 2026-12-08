import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ examples: [null], default: 20 }),
        ),
      ),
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
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ examples: [null], default: 20 }),
        ),
      ),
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
    v.object({
      templateId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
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
    v.object({
      templateId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      body: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the body content of the email template.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      folderId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing the identifier of the folder where the email template is stored.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the name of the email template.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the subject line of the email template.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(PublicTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
