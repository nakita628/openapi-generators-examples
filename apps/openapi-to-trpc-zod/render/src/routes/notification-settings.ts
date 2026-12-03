import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationOverrideWithCursorSchema } from '../components'

const t = initTRPC.create()

export const notificationSettingsRouter = t.router({
  getNotificationSettingsOwnersOwnerId: t.procedure
    .input(z.object({ ownerId: z.string() }))
    .output(
      z.object({
        ownerId: z.string(),
        slackEnabled: z.boolean(),
        emailEnabled: z.boolean(),
        previewNotificationsEnabled: z.boolean(),
        notificationsToSend: z.lazy(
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
      z.object({
        ownerId: z.string(),
        emailEnabled: z.boolean().exactOptional(),
        previewNotificationsEnabled: z.boolean().exactOptional(),
        notificationsToSend: z.enum(['none', 'failure', 'all']).exactOptional(),
      }),
    )
    .output(Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsOverrides: t.procedure
    .input(
      z.object({
        ownerId: z.array(z.string()).exactOptional(),
        serviceId: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(NotificationOverrideWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsOverridesServicesServiceId: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(
      z.object({
        serviceId: z.string(),
        previewNotificationsEnabled: z.lazy(
          () =>
            Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
        ),
        notificationsToSend: z.lazy(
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
      z.object({
        serviceId: z.string(),
        previewNotificationsEnabled: z.enum(['default', 'false', 'true']).exactOptional(),
        notificationsToSend: z.enum(['default', 'none', 'failure', 'all']).exactOptional(),
      }),
    )
    .output(
      Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
