import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchUpdateFormResponseSchema,
  EmptySchema,
  FormResponseSchema,
  FormSchema,
  FormSettingsSchema,
  InfoSchema,
  ItemSchema,
  ListFormResponsesResponseSchema,
  ListWatchesResponseSchema,
  RequestSchema,
  WatchSchema,
  WriteControlSchema,
} from '../components'

export const postV1Forms = os
  .route({
    method: 'POST',
    path: '/v1/forms',
    tags: ['forms'],
    description:
      'Create a new form using the title given in the provided form message in the request. *Important:* Only the form.info.title and form.info.document_title fields are copied to the new form. All other fields including the form description, items and settings are disallowed. To create a new form and add items, you must first call forms.create to create an empty form with a title and (optional) document title, and then call forms.update to add the items.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      formId: v.optional(
        v.pipe(
          v.string(),
          v.description('Output only. The form ID.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      info: v.optional(InfoSchema),
      items: v.optional(
        v.pipe(
          v.array(ItemSchema),
          v.description(
            "Required. A list of the form's items, which can include section headers, questions, embedded media, etc.",
          ),
        ),
      ),
      linkedSheetId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Output only. The ID of the linked Google Sheet which is accumulating responses from this Form (if such a Sheet exists).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      responderUri: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Output only. The form URI to share with responders. This opens a page that allows the user to submit responses but not edit the questions.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      revisionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Output only. The revision ID of the form. Used in the WriteControl in update requests to identify the revision on which the changes are based. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the form has not changed. Conversely, a changed ID (for the same form and user) usually means the form has been updated; however, a changed ID can also be due to internal factors such as ID format changes.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      settings: v.optional(FormSettingsSchema),
    }),
  )
  .output(FormSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FormsFormId = os
  .route({
    method: 'GET',
    path: '/v1/forms/{formId}',
    tags: ['forms'],
    description: 'Get a form.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      formId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(FormSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FormsFormIdResponses = os
  .route({
    method: 'GET',
    path: '/v1/forms/{formId}/responses',
    tags: ['forms'],
    description: "List a form's responses.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      formId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      filter: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListFormResponsesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FormsFormIdResponsesResponseId = os
  .route({
    method: 'GET',
    path: '/v1/forms/{formId}/responses/{responseId}',
    tags: ['forms'],
    description: 'Get one response from the form.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      formId: v.string(),
      responseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FormsFormIdWatches = os
  .route({
    method: 'GET',
    path: '/v1/forms/{formId}/watches',
    tags: ['forms'],
    description:
      'Return a list of the watches owned by the invoking project. The maximum number of watches is two: For each invoker, the limit is one for each event type per form.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      formId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(ListWatchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FormsFormIdWatches = os
  .route({
    method: 'POST',
    path: '/v1/forms/{formId}/watches',
    tags: ['forms'],
    description:
      'Create a new watch. If a watch ID is provided, it must be unused. For each invoking project, the per form limit is one watch per Watch.EventType. A watch expires seven days after it is created (see Watch.expire_time).',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      formId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      watch: v.optional(WatchSchema),
      watchId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID to use for the watch. If specified, the ID must not already be in use. If not specified, an ID is generated. This value should be 4-63 characters, and valid characters are /a-z-/.',
          ),
        ),
      ),
    }),
  )
  .output(WatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FormsFormIdWatchesWatchId = os
  .route({
    method: 'DELETE',
    path: '/v1/forms/{formId}/watches/{watchId}',
    tags: ['forms'],
    description: 'Delete a watch.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      formId: v.string(),
      watchId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FormsFormIdWatchesWatchIdRenew = os
  .route({
    method: 'POST',
    path: '/v1/forms/{formId}/watches/{watchId}:renew',
    tags: ['forms'],
    description:
      'Renew an existing watch for seven days. The state of the watch after renewal is `ACTIVE`, and the `expire_time` is seven days from the renewal. Renewing a watch in an error state (e.g. `SUSPENDED`) succeeds if the error is no longer present, but fail otherwise. After a watch has expired, RenewWatch returns `NOT_FOUND`.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      formId: v.string(),
      watchId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(WatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FormsFormIdBatchUpdate = os
  .route({
    method: 'POST',
    path: '/v1/forms/{formId}:batchUpdate',
    tags: ['forms'],
    description: 'Change the form with a batch of updates.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      formId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      includeFormInResponse: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to return an updated version of the model in the response.'),
        ),
      ),
      requests: v.optional(
        v.pipe(
          v.array(RequestSchema),
          v.description('Required. The update requests of this batch.'),
        ),
      ),
      writeControl: v.optional(WriteControlSchema),
    }),
  )
  .output(BatchUpdateFormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
