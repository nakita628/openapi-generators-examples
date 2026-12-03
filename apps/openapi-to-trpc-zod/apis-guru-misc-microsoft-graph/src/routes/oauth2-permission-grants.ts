import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema,
  MicrosoftGraphOAuth2PermissionGrantSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2PermissionGrantsRouter = t.router({
  getOauth2PermissionGrants: t.procedure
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
              'clientId',
              'clientId desc',
              'consentType',
              'consentType desc',
              'principalId',
              'principalId desc',
              'resourceId',
              'resourceId desc',
              'scope',
              'scope desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2PermissionGrants: t.procedure
    .input(MicrosoftGraphOAuth2PermissionGrantSchema)
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2PermissionGrantsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2PermissionGrantsMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(z.enum(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'clientId',
              'clientId desc',
              'consentType',
              'consentType desc',
              'principalId',
              'principalId desc',
              'resourceId',
              'resourceId desc',
              'scope',
              'scope desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphOAuth2PermissionGrantSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      z.object({
        'oAuth2PermissionGrant-id': z.string(),
        $select: z
          .array(z.enum(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(z.object({ 'oAuth2PermissionGrant-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      z.object({
        'oAuth2PermissionGrant-id': z.string(),
        body: MicrosoftGraphOAuth2PermissionGrantSchema,
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
