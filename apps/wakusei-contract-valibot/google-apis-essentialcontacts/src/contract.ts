import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema,
  GoogleCloudEssentialcontactsV1ContactSchema,
  GoogleCloudEssentialcontactsV1ListContactsResponseSchema,
  GoogleProtobufEmptySchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Gets a single contact.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
    .output(GoogleCloudEssentialcontactsV1ContactSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes a contact.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
    .output(GoogleProtobufEmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description: "Updates a contact. Note: A contact's email address cannot be changed.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
        updateMask: v.optional(v.string()),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
            ),
          ),
        ),
        languageTag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
            ),
          ),
        ),
        notificationCategorySubscriptions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'NOTIFICATION_CATEGORY_UNSPECIFIED',
                'ALL',
                'SUSPENSION',
                'SECURITY',
                'TECHNICAL',
                'BILLING',
                'LEGAL',
                'PRODUCT_UPDATES',
                'TECHNICAL_INCIDENTS',
              ]),
            ),
            v.description(
              'Required. The categories of notifications that the contact will receive communications for.',
            ),
          ),
        ),
        validateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
            ),
          ),
        ),
        validationState: v.optional(
          v.pipe(
            v.picklist(['VALIDATION_STATE_UNSPECIFIED', 'VALID', 'INVALID']),
            v.description(
              'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ContactSchema),
  getV1ParentContacts: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/contacts',
      tags: ['projects'],
      description: 'Lists the contacts that have been set on a resource.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(GoogleCloudEssentialcontactsV1ListContactsResponseSchema),
  postV1ParentContacts: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/contacts',
      tags: ['projects'],
      description: 'Adds a new contact for a resource.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
            ),
          ),
        ),
        languageTag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The identifier for the contact. Format: {resource_type}/{resource_id}/contacts/{contact_id}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        notificationCategorySubscriptions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'NOTIFICATION_CATEGORY_UNSPECIFIED',
                'ALL',
                'SUSPENSION',
                'SECURITY',
                'TECHNICAL',
                'BILLING',
                'LEGAL',
                'PRODUCT_UPDATES',
                'TECHNICAL_INCIDENTS',
              ]),
            ),
            v.description(
              'Required. The categories of notifications that the contact will receive communications for.',
            ),
          ),
        ),
        validateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
            ),
          ),
        ),
        validationState: v.optional(
          v.pipe(
            v.picklist(['VALIDATION_STATE_UNSPECIFIED', 'VALID', 'INVALID']),
            v.description(
              'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ContactSchema),
  getV1ParentContactsCompute: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/contacts:compute',
      tags: ['projects'],
      description:
        'Lists all contacts for the resource that are subscribed to the specified notification categories, including contacts inherited from any parent resources.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        notificationCategories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'NOTIFICATION_CATEGORY_UNSPECIFIED',
                'ALL',
                'SUSPENSION',
                'SECURITY',
                'TECHNICAL',
                'BILLING',
                'LEGAL',
                'PRODUCT_UPDATES',
                'TECHNICAL_INCIDENTS',
              ]),
            ),
          ),
        ),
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
    .output(GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema),
  postV1ResourceContactsSendTestMessage: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}/contacts:sendTestMessage',
      tags: ['projects'],
      description:
        'Allows a contact admin to send a test message to contact to verify that it has been configured correctly.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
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
        contacts: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. The list of names of the contacts to send a test message to. Format: organizations/{organization_id}/contacts/{contact_id}, folders/{folder_id}/contacts/{contact_id} or projects/{project_id}/contacts/{contact_id}',
            ),
          ),
        ),
        notificationCategory: v.optional(
          v.pipe(
            v.picklist([
              'NOTIFICATION_CATEGORY_UNSPECIFIED',
              'ALL',
              'SUSPENSION',
              'SECURITY',
              'TECHNICAL',
              'BILLING',
              'LEGAL',
              'PRODUCT_UPDATES',
              'TECHNICAL_INCIDENTS',
            ]),
            v.description(
              'Required. The notification category to send the test message for. All contacts must be subscribed to this category.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema),
}
