import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime', 'description', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesMicrosoftGraphGetAvailableExtensionProperties: t.procedure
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
  postDirectoryRoleTemplatesMicrosoftGraphGetByIds: t.procedure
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
  postDirectoryRoleTemplatesMicrosoftGraphValidateProperties: t.procedure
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
  getDirectoryRoleTemplatesDirectoryRoleTemplateId: t.procedure
    .input(
      z.object({
        'directoryRoleTemplate-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime', 'description', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryRoleTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectoryRoleTemplatesDirectoryRoleTemplateId: t.procedure
    .input(z.object({ 'directoryRoleTemplate-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDirectoryRoleTemplatesDirectoryRoleTemplateId: t.procedure
    .input(
      z.object({
        'directoryRoleTemplate-id': z.string(),
        body: MicrosoftGraphDirectoryRoleTemplateSchema,
      }),
    )
    .output(MicrosoftGraphDirectoryRoleTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      z.object({
        'directoryRoleTemplate-id': z.string(),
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
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      z.object({
        'directoryRoleTemplate-id': z.string(),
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
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      z.object({
        'directoryRoleTemplate-id': z.string(),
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
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      z.object({
        'directoryRoleTemplate-id': z.string(),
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
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphRestore: t.procedure
    .input(z.object({ 'directoryRoleTemplate-id': z.string() }))
    .output(z.union([MicrosoftGraphDirectoryObjectSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
