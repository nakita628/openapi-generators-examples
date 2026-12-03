import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphDirectoryRoleTemplateCollectionResponseSchema,
  MicrosoftGraphDirectoryRoleTemplateSchema,
  MicrosoftGraphExtensionPropertySchema,
} from '../components'

const t = initTRPC.create()

export const directoryRoleTemplatesRouter = t.router({
  getDirectoryRoleTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime', 'description', 'displayName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphDirectoryRoleTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplates: t.procedure
    .input(MicrosoftGraphDirectoryRoleTemplateSchema)
    .output(MicrosoftGraphDirectoryRoleTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRoleTemplatesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesMicrosoftGraphGetAvailableExtensionProperties: t.procedure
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
  postDirectoryRoleTemplatesMicrosoftGraphGetByIds: t.procedure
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
  postDirectoryRoleTemplatesMicrosoftGraphValidateProperties: t.procedure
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
  getDirectoryRoleTemplatesDirectoryRoleTemplateId: t.procedure
    .input(
      v.object({
        'directoryRoleTemplate-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime', 'description', 'displayName'])),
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
    .output(MicrosoftGraphDirectoryRoleTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectoryRoleTemplatesDirectoryRoleTemplateId: t.procedure
    .input(v.object({ 'directoryRoleTemplate-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDirectoryRoleTemplatesDirectoryRoleTemplateId: t.procedure
    .input(
      v.object({
        'directoryRoleTemplate-id': v.string(),
        body: MicrosoftGraphDirectoryRoleTemplateSchema,
      }),
    )
    .output(MicrosoftGraphDirectoryRoleTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      v.object({
        'directoryRoleTemplate-id': v.string(),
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
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      v.object({ 'directoryRoleTemplate-id': v.string(), ids: v.optional(v.array(v.string())) }),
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
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      v.object({
        'directoryRoleTemplate-id': v.string(),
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
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      v.object({
        'directoryRoleTemplate-id': v.string(),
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
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphRestore: t.procedure
    .input(v.object({ 'directoryRoleTemplate-id': v.string() }))
    .output(v.union([MicrosoftGraphDirectoryObjectSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
