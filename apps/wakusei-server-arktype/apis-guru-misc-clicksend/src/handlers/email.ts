import { os } from '@orpc/server'
import { type } from 'arktype'

export const putEmailAddressVerifyEmailAddressIdSend = os
  .route({
    method: 'PUT',
    path: '/email/address-verify/{email_address_id}/send',
    tags: ['Email Marketing'],
    summary: 'Send Verification Token',
  })
  .input(
    type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      activation_token: type('string'),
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
    type({
      'Body?': type('string').describe('{\n    "email_address" : "test222@user.com"\n}'),
      email_address: type('string').describe('Your email.'),
    }),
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
    type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .input(type({ filename: type('string') }))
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
  .input(type({ category_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates = os
  .route({
    method: 'GET',
    path: '/email/master-templates-categories/{category_id}/master-templates',
    tags: ['Email Marketing'],
    summary: 'Get All Templates For Category',
  })
  .input(type({ category_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailMasterTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/email/master-templates/{template_id}',
    tags: ['Email Marketing'],
    summary: 'Get Specific Master Template',
  })
  .input(type({ template_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailPrice = os
  .route({
    method: 'POST',
    path: '/email/price',
    tags: ['Transactional Email'],
    summary: 'Email Price',
  })
  .input(
    type({
      attachments: type('unknown[]').describe(
        'The attachments of the email. See sample request for more details.',
      ),
      'bcc?': type('unknown[]').describe(
        'The bcc of the email. See sample request for more details.',
      ),
      body: type('string').describe('The content of the email.'),
      'cc?': type('unknown[]').describe(
        'The cc of the email. See sample request for more details.',
      ),
      'from.email_address_id': type('number').describe("The sender's email address id."),
      'from.name?': type('string').describe("The sender's name."),
      subject: type('string').describe('The subject of the email.'),
      to: type('unknown[]').describe(
        'The recipients of the email. See sample request for more details.',
      ),
    }),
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
    type({
      url: type('string').describe(
        "Your URL if using the push option or 'poll' if using the pull option.",
      ),
    }),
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
    type({
      'attachments?': type('unknown[]').describe('The attachments of the email.'),
      'bcc?': type('unknown[]').describe(
        'The bcc of the email. Follows the same structure as `to`.',
      ),
      body: type('string').describe('The content of the email.'),
      'cc?': type('unknown[]').describe('The cc of the email. Follows the same structure as `to`.'),
      'from.email_address_id': type('number').describe("The sender's email address ID."),
      'from.name?': type('string').describe("The sender's name."),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      to: type('unknown[]').describe('The recipients of the email.'),
    }),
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
    type({
      template_id_master: type('number').describe(
        'The ID of the master template you want to base on.',
      ),
      template_name: type('string').describe('The intended name for the new template.'),
    }),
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
    type({
      template_id: type('string'),
      'image?': type('string').describe('Uploads your selected image file.'),
      'url?': type('string').describe('Uploads the image from the supplied URL.'),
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
    type({
      template_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      template_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      body: type('string').describe('Your template body.'),
      template_name: type('string').describe('The intended name for the new template.'),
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
    type({
      template_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
