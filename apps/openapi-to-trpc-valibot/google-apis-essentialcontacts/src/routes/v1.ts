import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema,
  GoogleCloudEssentialcontactsV1ContactSchema,
  GoogleCloudEssentialcontactsV1ListContactsResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
    .output(GoogleCloudEssentialcontactsV1ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContacts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ListContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentContacts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(GoogleCloudEssentialcontactsV1ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContactsCompute: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        notificationCategories: v.optional(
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceContactsSendTestMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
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
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
