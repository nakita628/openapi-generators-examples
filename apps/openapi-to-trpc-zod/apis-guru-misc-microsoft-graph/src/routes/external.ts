import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphExternalConnectorsConnectionOperationCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsConnectionOperationSchema,
  MicrosoftGraphExternalConnectorsExternalConnectionCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsExternalConnectionSchema,
  MicrosoftGraphExternalConnectorsExternalGroupCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsExternalGroupSchema,
  MicrosoftGraphExternalConnectorsExternalItemCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsExternalItemSchema,
  MicrosoftGraphExternalConnectorsExternalSchema,
  MicrosoftGraphExternalConnectorsIdentityCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsIdentitySchema,
  MicrosoftGraphExternalConnectorsSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const externalRouter = t.router({
  getExternal: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.literal('connections'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'connections']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternal: t.procedure
    .input(MicrosoftGraphExternalConnectorsExternalSchema)
    .output(MicrosoftGraphExternalConnectorsExternalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnections: t.procedure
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
              'configuration',
              'configuration desc',
              'description',
              'description desc',
              'name',
              'name desc',
              'state',
              'state desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'configuration',
              'description',
              'name',
              'state',
              'groups',
              'items',
              'operations',
              'schema',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'groups', 'items', 'operations', 'schema']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalConnectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnections: t.procedure
    .input(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'configuration',
              'description',
              'name',
              'state',
              'groups',
              'items',
              'operations',
              'schema',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'groups', 'items', 'operations', 'schema']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionId: t.procedure
    .input(z.object({ 'externalConnection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        body: MicrosoftGraphExternalConnectorsExternalConnectionSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroups: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'description', 'displayName', 'members']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'members']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnectionsExternalConnectionIdGroups: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        body: MicrosoftGraphExternalConnectorsExternalGroupSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsCount: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalGroup-id': z.string(),
        $select: z
          .array(z.enum(['id', 'description', 'displayName', 'members']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'members']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(z.object({ 'externalConnection-id': z.string(), 'externalGroup-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalGroup-id': z.string(),
        body: MicrosoftGraphExternalConnectorsExternalGroupSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalGroup-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'type', 'type desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'type']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentityCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalGroup-id': z.string(),
        body: MicrosoftGraphExternalConnectorsIdentitySchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalGroup-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalGroup-id': z.string(),
        'identity-id': z.string(),
        $select: z
          .array(z.enum(['id', 'type']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalGroup-id': z.string(),
        'identity-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalGroup-id': z.string(),
        'identity-id': z.string(),
        body: MicrosoftGraphExternalConnectorsIdentitySchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdItems: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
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
              'acl',
              'acl desc',
              'content',
              'content desc',
              'properties',
              'properties desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'acl', 'content', 'properties']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnectionsExternalConnectionIdItems: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        body: MicrosoftGraphExternalConnectorsExternalItemSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdItemsCount: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalItem-id': z.string(),
        $select: z
          .array(z.enum(['id', 'acl', 'content', 'properties']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(z.object({ 'externalConnection-id': z.string(), 'externalItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalItem-id': z.string(),
        body: MicrosoftGraphExternalConnectorsExternalItemSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdOperations: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'error', 'error desc', 'status', 'status desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'error', 'status']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnectionsExternalConnectionIdOperations: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        body: MicrosoftGraphExternalConnectorsConnectionOperationSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdOperationsCount: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'connectionOperation-id': z.string(),
        $select: z
          .array(z.enum(['id', 'error', 'status']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(z.object({ 'externalConnection-id': z.string(), 'connectionOperation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'connectionOperation-id': z.string(),
        body: MicrosoftGraphExternalConnectorsConnectionOperationSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdSchema: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        $select: z
          .array(z.enum(['id', 'baseType', 'properties']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdSchema: t.procedure
    .input(z.object({ 'externalConnection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdSchema: t.procedure
    .input(
      z.object({
        'externalConnection-id': z.string(),
        body: MicrosoftGraphExternalConnectorsSchemaSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
