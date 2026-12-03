import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NotificationOverrideWithCursorSchema } from '../components'

const t = initTRPC.create()

export const notificationSettingsRouter = t.router({
  getNotificationSettingsOwnersOwnerId: t.procedure
    .input(v.object({ ownerId: v.string() }))
    .output(
      v.object({
        ownerId: v.string(),
        slackEnabled: v.boolean(),
        emailEnabled: v.boolean(),
        previewNotificationsEnabled: v.boolean(),
        notificationsToSend: v.lazy(
          () =>
            Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsOwnersOwnerId: t.procedure
    .input(
      v.object({
        ownerId: v.string(),
        emailEnabled: v.optional(v.boolean()),
        previewNotificationsEnabled: v.optional(v.boolean()),
        notificationsToSend: v.optional(v.picklist(['none', 'failure', 'all'])),
      }),
    )
    .output(Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsOverrides: t.procedure
    .input(
      v.object({
        ownerId: v.optional(v.array(v.string())),
        serviceId: v.optional(v.array(v.string())),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(NotificationOverrideWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsOverridesServicesServiceId: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(
      v.object({
        serviceId: v.string(),
        previewNotificationsEnabled: v.lazy(
          () =>
            Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
        ),
        notificationsToSend: v.lazy(
          () =>
            Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsOverridesServicesServiceId: t.procedure
    .input(
      v.object({
        serviceId: v.string(),
        previewNotificationsEnabled: v.optional(v.picklist(['default', 'false', 'true'])),
        notificationsToSend: v.optional(v.picklist(['default', 'none', 'failure', 'all'])),
      }),
    )
    .output(
      Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
