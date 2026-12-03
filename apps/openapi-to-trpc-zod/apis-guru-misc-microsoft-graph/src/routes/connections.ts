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
  MicrosoftGraphExternalConnectorsIdentityCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsIdentitySchema,
  MicrosoftGraphExternalConnectorsSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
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
  postConnections: t.procedure
    .input(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionId: t.procedure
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
  deleteConnectionsExternalConnectionId: t.procedure
    .input(z.object({ 'externalConnection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionId: t.procedure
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
  getConnectionsExternalConnectionIdGroups: t.procedure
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
  postConnectionsExternalConnectionIdGroups: t.procedure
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
  getConnectionsExternalConnectionIdGroupsCount: t.procedure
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
  getConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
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
  deleteConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(z.object({ 'externalConnection-id': z.string(), 'externalGroup-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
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
  getConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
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
  postConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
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
  getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount: t.procedure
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
  getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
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
  deleteConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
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
  patchConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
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
  getConnectionsExternalConnectionIdItems: t.procedure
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
  postConnectionsExternalConnectionIdItems: t.procedure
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
  getConnectionsExternalConnectionIdItemsCount: t.procedure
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
  getConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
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
  deleteConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(z.object({ 'externalConnection-id': z.string(), 'externalItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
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
  getConnectionsExternalConnectionIdOperations: t.procedure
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
  postConnectionsExternalConnectionIdOperations: t.procedure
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
  getConnectionsExternalConnectionIdOperationsCount: t.procedure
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
  getConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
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
  deleteConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(z.object({ 'externalConnection-id': z.string(), 'connectionOperation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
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
  getConnectionsExternalConnectionIdSchema: t.procedure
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
  deleteConnectionsExternalConnectionIdSchema: t.procedure
    .input(z.object({ 'externalConnection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdSchema: t.procedure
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
