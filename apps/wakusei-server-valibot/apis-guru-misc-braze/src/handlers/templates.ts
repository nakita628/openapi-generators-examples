import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTemplatesEmailInfo = os
  .route({
    method: 'GET',
    path: '/templates/email/info',
    tags: ['Templates', 'Email Templates'],
    summary: 'See Email Template Information',
    description:
      'Use to get information on your email templates.\n\nUse the Template REST APIs to programmatically manage the email templates that you have stored on the Braze dashboard, on the Templates & Media page. Braze provides two endpoints for creating and updating your email templates.\n\n### Request Components\n- [Template Identifier](https://www.braze.com/docs/api/identifier_types/)',
  })
  .input(
    v.object({
      email_template_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['{{email_template_id}}'] })),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesEmailList = os
  .route({
    method: 'GET',
    path: '/templates/email/list',
    tags: ['Templates', 'Email Templates'],
    summary: 'List Available Email Templates',
    description:
      'Use this endpoint to get a list of available templates in your Braze account.\n\nUse the Template REST APIs to programmatically manage the email templates that you have stored on the Braze dashboard, on the Templates & Media page. Braze provides two endpoints for creating and updating your email templates.\n\n### Successful Response Properties\n```json\n{\n  "count": number of templates returned\n  "templates": [template with the following properties]:\n    "email_template_id": (string) your email template\'s API Identifier,\n    "template_name": (string) the name of your email template,\n    "created_at": (string, in ISO 8601),\n    "updated_at": (string, in ISO 8601),\n    "tags": (array of strings) tags appended to the template\n}\n  ```',
  })
  .input(
    v.object({
      modified_after: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2020-01-01T01:01:01.000000'] })),
      ),
      modified_before: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2020-02-01T01:01:01.000000'] })),
      ),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
      offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
