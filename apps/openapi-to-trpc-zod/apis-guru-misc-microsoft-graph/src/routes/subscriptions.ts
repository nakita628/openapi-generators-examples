import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphSubscriptionCollectionResponseSchema,
  MicrosoftGraphSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      z.object({
        $search: z.string().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'applicationId',
              'changeType',
              'clientState',
              'creatorId',
              'encryptionCertificate',
              'encryptionCertificateId',
              'expirationDateTime',
              'includeResourceData',
              'latestSupportedTlsVersion',
              'lifecycleNotificationUrl',
              'notificationQueryOptions',
              'notificationUrl',
              'notificationUrlAppId',
              'resource',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSubscriptionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(MicrosoftGraphSubscriptionSchema)
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        'subscription-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'applicationId',
              'changeType',
              'clientState',
              'creatorId',
              'encryptionCertificate',
              'encryptionCertificateId',
              'expirationDateTime',
              'includeResourceData',
              'latestSupportedTlsVersion',
              'lifecycleNotificationUrl',
              'notificationQueryOptions',
              'notificationUrl',
              'notificationUrlAppId',
              'resource',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ 'subscription-id': z.string(), body: MicrosoftGraphSubscriptionSchema }))
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
