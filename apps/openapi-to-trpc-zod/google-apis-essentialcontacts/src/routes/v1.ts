import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(GoogleCloudEssentialcontactsV1ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContacts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ListContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentContacts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(GoogleCloudEssentialcontactsV1ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContactsCompute: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        notificationCategories: z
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
          .exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceContactsSendTestMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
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
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
