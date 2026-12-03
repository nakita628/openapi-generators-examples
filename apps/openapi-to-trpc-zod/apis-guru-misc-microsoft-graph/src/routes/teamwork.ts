import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkSchema,
  MicrosoftGraphWorkforceIntegrationCollectionResponseSchema,
  MicrosoftGraphWorkforceIntegrationSchema,
} from '../components'

const t = initTRPC.create()

export const teamworkRouter = t.router({
  getTeamwork: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.enum(['id', 'workforceIntegrations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'workforceIntegrations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamwork: t.procedure
    .input(MicrosoftGraphTeamworkSchema)
    .output(MicrosoftGraphTeamworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamworkMicrosoftGraphSendActivityNotificationToRecipients: t.procedure
    .input(
      z.object({
        activityType: z.string().nullable().exactOptional(),
        chainId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        previewText: z
          .union([MicrosoftGraphItemBodySchema, z.object({}).nullable()])
          .exactOptional(),
        recipients: z
          .array(
            z.union([MicrosoftGraphTeamworkNotificationRecipientSchema, z.object({}).nullable()]),
          )
          .exactOptional(),
        teamsAppId: z.string().nullable().exactOptional(),
        templateParameters: z
          .array(z.union([MicrosoftGraphKeyValuePairSchema, z.object({}).nullable()]))
          .exactOptional(),
        topic: z
          .union([MicrosoftGraphTeamworkActivityTopicSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrations: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'apiVersion',
              'apiVersion desc',
              'displayName',
              'displayName desc',
              'encryption',
              'encryption desc',
              'isActive',
              'isActive desc',
              'supportedEntities',
              'supportedEntities desc',
              'url',
              'url desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'apiVersion',
              'displayName',
              'encryption',
              'isActive',
              'supportedEntities',
              'url',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkforceIntegrationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamworkWorkforceIntegrations: t.procedure
    .input(MicrosoftGraphWorkforceIntegrationSchema)
    .output(MicrosoftGraphWorkforceIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(
      z.object({
        'workforceIntegration-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'apiVersion',
              'displayName',
              'encryption',
              'isActive',
              'supportedEntities',
              'url',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWorkforceIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(z.object({ 'workforceIntegration-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(
      z.object({
        'workforceIntegration-id': z.string(),
        body: MicrosoftGraphWorkforceIntegrationSchema,
      }),
    )
    .output(MicrosoftGraphWorkforceIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
