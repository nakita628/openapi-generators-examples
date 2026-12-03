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
  MicrosoftGraphExternalConnectorsExternalSchema,
  MicrosoftGraphExternalConnectorsIdentityCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsIdentitySchema,
  MicrosoftGraphExternalConnectorsSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const externalRouter = t.router({
  getExternal: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.literal('connections')),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'connections'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
  postExternalConnections: t.procedure
    .input(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionId: t.procedure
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
  deleteExternalConnectionsExternalConnectionId: t.procedure
    .input(v.object({ 'externalConnection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionId: t.procedure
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
  getExternalConnectionsExternalConnectionIdGroups: t.procedure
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
  postExternalConnectionsExternalConnectionIdGroups: t.procedure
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
  getExternalConnectionsExternalConnectionIdGroupsCount: t.procedure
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
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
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
  deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(v.object({ 'externalConnection-id': v.string(), 'externalGroup-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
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
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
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
  postExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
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
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount: t.procedure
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
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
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
  deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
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
  patchExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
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
  getExternalConnectionsExternalConnectionIdItems: t.procedure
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
  postExternalConnectionsExternalConnectionIdItems: t.procedure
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
  getExternalConnectionsExternalConnectionIdItemsCount: t.procedure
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
  getExternalConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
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
  deleteExternalConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(v.object({ 'externalConnection-id': v.string(), 'externalItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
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
  getExternalConnectionsExternalConnectionIdOperations: t.procedure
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
  postExternalConnectionsExternalConnectionIdOperations: t.procedure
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
  getExternalConnectionsExternalConnectionIdOperationsCount: t.procedure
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
  getExternalConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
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
  deleteExternalConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(v.object({ 'externalConnection-id': v.string(), 'connectionOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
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
  getExternalConnectionsExternalConnectionIdSchema: t.procedure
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
  deleteExternalConnectionsExternalConnectionIdSchema: t.procedure
    .input(v.object({ 'externalConnection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdSchema: t.procedure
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
