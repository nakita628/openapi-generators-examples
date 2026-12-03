import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
                'configuration',
                'configuration desc',
                'description',
                'description desc',
                'name',
                'name desc',
                'state',
                'state desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'groups', 'items', 'operations', 'schema'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'groups', 'items', 'operations', 'schema'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionId: t.procedure
    .input(v.object({ 'externalConnection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        body: MicrosoftGraphExternalConnectorsExternalConnectionSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroups: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'description', 'displayName', 'members'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'members'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsExternalConnectionIdGroups: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        body: MicrosoftGraphExternalConnectorsExternalGroupSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsCount: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalGroup-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'description', 'displayName', 'members'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'members'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(v.object({ 'externalConnection-id': v.string(), 'externalGroup-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalGroup-id': v.string(),
        body: MicrosoftGraphExternalConnectorsExternalGroupSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalGroup-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'type', 'type desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'type'])),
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
    .output(MicrosoftGraphExternalConnectorsIdentityCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalGroup-id': v.string(),
        body: MicrosoftGraphExternalConnectorsIdentitySchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalGroup-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalGroup-id': v.string(),
        'identity-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'type'])),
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
    .output(MicrosoftGraphExternalConnectorsIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalGroup-id': v.string(),
        'identity-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalGroup-id': v.string(),
        'identity-id': v.string(),
        body: MicrosoftGraphExternalConnectorsIdentitySchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdItems: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'acl',
                'acl desc',
                'content',
                'content desc',
                'properties',
                'properties desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'acl', 'content', 'properties'])),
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
    .output(MicrosoftGraphExternalConnectorsExternalItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsExternalConnectionIdItems: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        body: MicrosoftGraphExternalConnectorsExternalItemSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdItemsCount: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'acl', 'content', 'properties'])),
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
    .output(MicrosoftGraphExternalConnectorsExternalItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(v.object({ 'externalConnection-id': v.string(), 'externalItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'externalItem-id': v.string(),
        body: MicrosoftGraphExternalConnectorsExternalItemSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdOperations: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'error', 'error desc', 'status', 'status desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'error', 'status'])),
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
    .output(MicrosoftGraphExternalConnectorsConnectionOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsExternalConnectionIdOperations: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        body: MicrosoftGraphExternalConnectorsConnectionOperationSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdOperationsCount: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'connectionOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'error', 'status'])),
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
    .output(MicrosoftGraphExternalConnectorsConnectionOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(v.object({ 'externalConnection-id': v.string(), 'connectionOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        'connectionOperation-id': v.string(),
        body: MicrosoftGraphExternalConnectorsConnectionOperationSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdSchema: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'baseType', 'properties'])),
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
    .output(MicrosoftGraphExternalConnectorsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdSchema: t.procedure
    .input(v.object({ 'externalConnection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdSchema: t.procedure
    .input(
      v.object({
        'externalConnection-id': v.string(),
        body: MicrosoftGraphExternalConnectorsSchemaSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
