import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $search: v.string(),
          $filter: v.string(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'clientAppId',
                'clientId',
                'permission',
                'permissionType',
                'resourceAppId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.object({ isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false) }))
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(MicrosoftGraphExtensionPropertySchema) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsMicrosoftGraphGetByIds: t.procedure
    .input(
      v.partial(v.object({ ids: v.array(v.string()), types: v.array(v.nullable(v.string())) })),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(MicrosoftGraphDirectoryObjectSchema) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsMicrosoftGraphValidateProperties: t.procedure
    .input(
      v.partial(
        v.object({
          displayName: v.nullable(v.string()),
          entityType: v.nullable(v.string()),
          mailNickname: v.nullable(v.string()),
          onBehalfOfUserId: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionGrantsResourceSpecificPermissionGrantId: t.procedure
    .input(
      v.object({
        'resourceSpecificPermissionGrant-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deletedDateTime',
                'clientAppId',
                'clientId',
                'permission',
                'permissionType',
                'resourceAppId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionGrantsResourceSpecificPermissionGrantId: t.procedure
    .input(v.object({ 'resourceSpecificPermissionGrant-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionGrantsResourceSpecificPermissionGrantId: t.procedure
    .input(
      v.object({
        'resourceSpecificPermissionGrant-id': v.string(),
        body: MicrosoftGraphResourceSpecificPermissionGrantSchema,
      }),
    )
    .output(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      v.object({
        'resourceSpecificPermissionGrant-id': v.string(),
        groupIds: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.string()) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      v.object({
        'resourceSpecificPermissionGrant-id': v.string(),
        ids: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.string()) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      v.object({
        'resourceSpecificPermissionGrant-id': v.string(),
        securityEnabledOnly: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.string()) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      v.object({
        'resourceSpecificPermissionGrant-id': v.string(),
        securityEnabledOnly: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.string()) })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphRestore: t.procedure
    .input(v.object({ 'resourceSpecificPermissionGrant-id': v.string() }))
    .output(v.union([MicrosoftGraphDirectoryObjectSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
