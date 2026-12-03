import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphGroupSettingTemplateCollectionResponseSchema,
  MicrosoftGraphGroupSettingTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const groupSettingTemplatesRouter = t.router({
  getGroupSettingTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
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
                'values',
                'values desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime', 'description', 'displayName', 'values'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphGroupSettingTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupSettingTemplates: t.procedure
    .input(MicrosoftGraphGroupSettingTemplateSchema)
    .output(MicrosoftGraphGroupSettingTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupSettingTemplatesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupSettingTemplatesMicrosoftGraphGetAvailableExtensionProperties: t.procedure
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
  postGroupSettingTemplatesMicrosoftGraphGetByIds: t.procedure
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
  postGroupSettingTemplatesMicrosoftGraphValidateProperties: t.procedure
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
  getGroupSettingTemplatesGroupSettingTemplateId: t.procedure
    .input(
      v.object({
        'groupSettingTemplate-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime', 'description', 'displayName', 'values'])),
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
    .output(MicrosoftGraphGroupSettingTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupSettingTemplatesGroupSettingTemplateId: t.procedure
    .input(v.object({ 'groupSettingTemplate-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupSettingTemplatesGroupSettingTemplateId: t.procedure
    .input(
      v.object({
        'groupSettingTemplate-id': v.string(),
        body: MicrosoftGraphGroupSettingTemplateSchema,
      }),
    )
    .output(MicrosoftGraphGroupSettingTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      v.object({
        'groupSettingTemplate-id': v.string(),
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
  postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      v.object({ 'groupSettingTemplate-id': v.string(), ids: v.optional(v.array(v.string())) }),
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
  postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      v.object({
        'groupSettingTemplate-id': v.string(),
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
  postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      v.object({
        'groupSettingTemplate-id': v.string(),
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
  postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphRestore: t.procedure
    .input(v.object({ 'groupSettingTemplate-id': v.string() }))
    .output(v.union([MicrosoftGraphDirectoryObjectSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
