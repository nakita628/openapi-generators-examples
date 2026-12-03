import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
          })
          .exactOptional(),
        languageTag: z
          .string()
          .meta({
            description:
              'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
          })
          .exactOptional(),
        notificationCategorySubscriptions: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'Required. The categories of notifications that the contact will receive communications for.',
          })
          .exactOptional(),
        validateTime: z
          .string()
          .meta({
            description:
              'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
          })
          .exactOptional(),
        validationState: z
          .enum(['VALIDATION_STATE_UNSPECIFIED', 'VALID', 'INVALID'])
          .meta({
            description:
              'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
          })
          .exactOptional(),
        languageTag: z
          .string()
          .meta({
            description:
              'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The identifier for the contact. Format: {resource_type}/{resource_id}/contacts/{contact_id}',
            readOnly: true,
          })
          .exactOptional(),
        notificationCategorySubscriptions: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'Required. The categories of notifications that the contact will receive communications for.',
          })
          .exactOptional(),
        validateTime: z
          .string()
          .meta({
            description:
              'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
          })
          .exactOptional(),
        validationState: z
          .enum(['VALIDATION_STATE_UNSPECIFIED', 'VALID', 'INVALID'])
          .meta({
            description:
              'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        notificationCategories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contacts: z
          .array(z.string())
          .meta({
            description:
              'Required. The list of names of the contacts to send a test message to. Format: organizations/{organization_id}/contacts/{contact_id}, folders/{folder_id}/contacts/{contact_id} or projects/{project_id}/contacts/{contact_id}',
          })
          .exactOptional(),
        notificationCategory: z
          .enum([
            'NOTIFICATION_CATEGORY_UNSPECIFIED',
            'ALL',
            'SUSPENSION',
            'SECURITY',
            'TECHNICAL',
            'BILLING',
            'LEGAL',
            'PRODUCT_UPDATES',
            'TECHNICAL_INCIDENTS',
          ])
          .meta({
            description:
              'Required. The notification category to send the test message for. All contacts must be subscribed to this category.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema),
}
