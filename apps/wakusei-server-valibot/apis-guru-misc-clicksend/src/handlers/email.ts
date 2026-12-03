import { os } from '@orpc/server'
import * as v from 'valibot'

export const putEmailAddressVerifyEmailAddressIdSend = os
  .route({
    method: 'PUT',
    path: '/email/address-verify/{email_address_id}/send',
    tags: ['Email Marketing'],
    summary: 'Send Verification Token',
  })
  .input(
    v.object({
      email_address_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmailAddressVerifyEmailAddressIdVerifyActivationToken = os
  .route({
    method: 'PUT',
    path: '/email/address-verify/{email_address_id}/verify/{activation_token}',
    tags: ['Email Marketing'],
    summary: 'Verify Allowed Email Address',
  })
  .input(
    v.object({
      email_address_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      activation_token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailAddresses = os
  .route({
    method: 'GET',
    path: '/email/addresses',
    tags: ['Email Marketing'],
    summary: 'Get All Allowed Email Addresses',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailAddresses = os
  .route({
    method: 'POST',
    path: '/email/addresses',
    tags: ['Email Marketing'],
    summary: 'Create Allowed Email Address',
  })
  .input(
    v.pipe(
      v.object({
        Body: v.optional(
          v.pipe(v.string(), v.description('{\n    "email_address" : "test222@user.com"\n}')),
        ),
        email_address: v.pipe(v.string(), v.description('Your email.')),
      }),
      v.metadata({ examples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailAddressesEmailAddressId = os
  .route({
    method: 'GET',
    path: '/email/addresses/{email_address_id}',
    tags: ['Email Marketing'],
    summary: 'Get Specific Allowed Email Address',
  })
  .input(
    v.object({
      email_address_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmailAddressesEmailAddressId = os
  .route({
    method: 'DELETE',
    path: '/email/addresses/{email_address_id}',
    tags: ['Email Marketing'],
    summary: 'Delete Allowed Email Address',
  })
  .input(
    v.object({
      email_address_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailHistory = os
  .route({
    method: 'GET',
    path: '/email/history',
    tags: ['Transactional Email'],
    summary: 'Email History',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailHistoryExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/email/history/export?filename={filename}',
    tags: ['Transactional Email'],
    summary: 'Export History',
  })
  .input(v.object({ filename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailMasterTemplates = os
  .route({
    method: 'GET',
    path: '/email/master-templates',
    tags: ['Email Marketing'],
    summary: 'Get All Master Email Templates',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailMasterTemplatesCategories = os
  .route({
    method: 'GET',
    path: '/email/master-templates-categories',
    tags: ['Email Marketing'],
    summary: 'Get All Master Template Categories',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailMasterTemplatesCategoriesCategoryId = os
  .route({
    method: 'GET',
    path: '/email/master-templates-categories/{category_id}',
    tags: ['Email Marketing'],
    summary: 'Get Specific Email Template Category',
  })
  .input(v.object({ category_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates = os
  .route({
    method: 'GET',
    path: '/email/master-templates-categories/{category_id}/master-templates',
    tags: ['Email Marketing'],
    summary: 'Get All Templates For Category',
  })
  .input(v.object({ category_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailMasterTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/email/master-templates/{template_id}',
    tags: ['Email Marketing'],
    summary: 'Get Specific Master Template',
  })
  .input(v.object({ template_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailPrice = os
  .route({
    method: 'POST',
    path: '/email/price',
    tags: ['Transactional Email'],
    summary: 'Email Price',
  })
  .input(
    v.pipe(
      v.object({
        attachments: v.pipe(
          v.array(v.any()),
          v.description('The attachments of the email. See sample request for more details.'),
        ),
        bcc: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description('The bcc of the email. See sample request for more details.'),
          ),
        ),
        body: v.pipe(v.string(), v.description('The content of the email.')),
        cc: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description('The cc of the email. See sample request for more details.'),
          ),
        ),
        'from.email_address_id': v.pipe(
          v.number(),
          v.description("The sender's email address id."),
        ),
        'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
        subject: v.pipe(v.string(), v.description('The subject of the email.')),
        to: v.pipe(
          v.array(v.any()),
          v.description('The recipients of the email. See sample request for more details.'),
        ),
      }),
      v.metadata({
        examples: [
          {
            attachments: [
              {
                content: '<string>',
                content_id: '<string>',
                disposition: '<string>',
                filename: '<string>',
                type: '<string>',
              },
            ],
            bcc: [{ email: '<string>', name: '<string>' }],
            body: '<string>|required',
            cc: [{ email: '<string>', name: '<string>' }],
            from: { email_address_id: '<integer>|required', name: '<string>' },
            schedule: '<integer>',
            subject: '<string>|required',
            to: [{ email: '<string>|required', name: '<string>' }],
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailReceipts = os
  .route({
    method: 'POST',
    path: '/email/receipts',
    tags: ['Transactional Email'],
    summary: 'Add a Test Delivery Receipt',
  })
  .input(
    v.pipe(
      v.object({
        url: v.pipe(
          v.string(),
          v.description("Your URL if using the push option or 'poll' if using the pull option."),
        ),
      }),
      v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailSend = os
  .route({
    method: 'POST',
    path: '/email/send',
    tags: ['Transactional Email'],
    summary: 'Email Send',
  })
  .input(
    v.pipe(
      v.object({
        attachments: v.optional(
          v.pipe(v.array(v.any()), v.description('The attachments of the email.')),
        ),
        bcc: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description('The bcc of the email. Follows the same structure as `to`.'),
          ),
        ),
        body: v.pipe(v.string(), v.description('The content of the email.')),
        cc: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description('The cc of the email. Follows the same structure as `to`.'),
          ),
        ),
        'from.email_address_id': v.pipe(
          v.number(),
          v.description("The sender's email address ID."),
        ),
        'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
        schedule: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            ),
          ),
        ),
        to: v.pipe(v.array(v.any()), v.description('The recipients of the email.')),
      }),
      v.metadata({
        examples: [
          {
            attachments: [
              {
                content: 'ZmlsZSBjb250ZW50cw==',
                content_id: 'text',
                disposition: 'attachment',
                filename: 'text.txt',
                type: 'text/plain',
              },
            ],
            bcc: [{ email: 'test3@clicksend.com', name: 'Joseph Doe' }],
            body: 'Lorem ipsum',
            cc: [{ email: 'test2@clicksend.com', name: 'Jane Doe' }],
            from: { email_address_id: 1, name: 'Joanne Doe' },
            subject: 'Test subject',
            to: [{ email: 'test@clicksend.com', name: 'John Doe' }],
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailTemplates = os
  .route({
    method: 'GET',
    path: '/email/templates',
    tags: ['Email Marketing'],
    summary: 'Get All Email Templates',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailTemplates = os
  .route({
    method: 'POST',
    path: '/email/templates',
    tags: ['Email Marketing'],
    summary: 'Create New Email Template from Master Template',
  })
  .input(
    v.pipe(
      v.object({
        template_id_master: v.pipe(
          v.number(),
          v.description('The ID of the master template you want to base on.'),
        ),
        template_name: v.pipe(v.string(), v.description('The intended name for the new template.')),
      }),
      v.metadata({ examples: [{ template_id_master: 57, template_name: 'Minions' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailTemplatesImagesTemplateId = os
  .route({
    method: 'POST',
    path: '/email/templates-images/{template_id}',
    tags: ['Email Marketing'],
    summary: 'Upload Image to Specific Template',
  })
  .input(
    v.object({
      template_id: v.string(),
      image: v.optional(v.pipe(v.string(), v.description('Uploads your selected image file.'))),
      url: v.optional(
        v.pipe(v.string(), v.description('Uploads the image from the supplied URL.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/email/templates/{template_id}',
    tags: ['Email Marketing'],
    summary: 'Get Specific Email Template',
  })
  .input(
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmailTemplatesTemplateId = os
  .route({
    method: 'PUT',
    path: '/email/templates/{template_id}',
    tags: ['Email Marketing'],
    summary: 'Update an Email Template',
  })
  .input(
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      body: v.pipe(v.string(), v.description('Your template body.')),
      template_name: v.pipe(v.string(), v.description('The intended name for the new template.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmailTemplatesTemplateId = os
  .route({
    method: 'DELETE',
    path: '/email/templates/{template_id}',
    tags: ['Email Marketing'],
    summary: 'Delete Email Template',
  })
  .input(
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
