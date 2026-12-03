import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphResourceSpecificPermissionGrantCollectionResponseSchema,
  MicrosoftGraphResourceSpecificPermissionGrantSchema,
} from '../components'

const t = initTRPC.create()

export const permissionGrantsRouter = t.router({
  getPermissionGrants: t.procedure
    .input(
      z.object({
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'clientAppId',
              'clientAppId desc',
              'clientId',
              'clientId desc',
              'permission',
              'permission desc',
              'permissionType',
              'permissionType desc',
              'resourceAppId',
              'resourceAppId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'clientAppId',
              'clientId',
              'permission',
              'permissionType',
              'resourceAppId',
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
    .output(MicrosoftGraphResourceSpecificPermissionGrantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrants: t.procedure
    .input(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .output(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(
      z.object({ isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional() }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(MicrosoftGraphExtensionPropertySchema).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsMicrosoftGraphGetByIds: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()).exactOptional(),
        types: z.array(z.string().nullable()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(MicrosoftGraphDirectoryObjectSchema).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsMicrosoftGraphValidateProperties: t.procedure
    .input(
      z.object({
        displayName: z.string().nullable().exactOptional(),
        entityType: z.string().nullable().exactOptional(),
        mailNickname: z.string().nullable().exactOptional(),
        onBehalfOfUserId: z
          .uuid()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .nullable()
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionGrantsResourceSpecificPermissionGrantId: t.procedure
    .input(
      z.object({
        'resourceSpecificPermissionGrant-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'clientAppId',
              'clientId',
              'permission',
              'permissionType',
              'resourceAppId',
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
    .output(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionGrantsResourceSpecificPermissionGrantId: t.procedure
    .input(z.object({ 'resourceSpecificPermissionGrant-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionGrantsResourceSpecificPermissionGrantId: t.procedure
    .input(
      z.object({
        'resourceSpecificPermissionGrant-id': z.string(),
        body: MicrosoftGraphResourceSpecificPermissionGrantSchema,
      }),
    )
    .output(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      z.object({
        'resourceSpecificPermissionGrant-id': z.string(),
        groupIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      z.object({
        'resourceSpecificPermissionGrant-id': z.string(),
        ids: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      z.object({
        'resourceSpecificPermissionGrant-id': z.string(),
        securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      z.object({
        'resourceSpecificPermissionGrant-id': z.string(),
        securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphRestore: t.procedure
    .input(z.object({ 'resourceSpecificPermissionGrant-id': z.string() }))
    .output(z.union([MicrosoftGraphDirectoryObjectSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
