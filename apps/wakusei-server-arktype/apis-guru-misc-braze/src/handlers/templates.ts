import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTemplatesEmailInfo = os
  .route({
    method: 'GET',
    path: '/templates/email/info',
    tags: ['Templates', 'Email Templates'],
    summary: 'See Email Template Information',
    description:
      'Use to get information on your email templates.\n\nUse the Template REST APIs to programmatically manage the email templates that you have stored on the Braze dashboard, on the Templates & Media page. Braze provides two endpoints for creating and updating your email templates.\n\n### Request Components\n- [Template Identifier](https://www.braze.com/docs/api/identifier_types/)',
  })
  .input(type({ 'email_template_id?': type('string') }))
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
    type({
      'modified_after?': type('string'),
      'modified_before?': type('string'),
      'limit?': type('string'),
      'offset?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
