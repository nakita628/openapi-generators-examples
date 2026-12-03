import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literal('connections')).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'connections'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternal: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'groups', 'items', 'operations', 'schema'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphExternalConnectorsExternalConnectionCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnections: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalConnectionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'groups', 'items', 'operations', 'schema'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'externalConnection-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsExternalConnectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'description', 'displayName', 'members'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'members'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphExternalConnectorsExternalGroupCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnectionsExternalConnectionIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsExternalGroupSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalGroup-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'description', 'displayName', 'members'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'members'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalGroup-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalGroup-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsExternalGroupSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalGroup-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc', 'type', 'type desc'])).check(
              Schema.isUnique(),
            ),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'type'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsIdentityCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalGroup-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsIdentitySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsIdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalGroup-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalGroup-id': Schema.String,
          'identity-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'type'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsIdentitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalGroup-id': Schema.String,
          'identity-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalGroup-id': Schema.String,
          'identity-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsIdentitySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsIdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'acl',
                'acl desc',
                'content',
                'content desc',
                'properties',
                'properties desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'acl', 'content', 'properties'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphExternalConnectorsExternalItemCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnectionsExternalConnectionIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsExternalItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdItemsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'acl', 'content', 'properties'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'externalConnection-id': Schema.String, 'externalItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'externalItem-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsExternalItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsExternalItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'error', 'error desc', 'status', 'status desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'error', 'status'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphExternalConnectorsConnectionOperationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalConnectionsExternalConnectionIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsConnectionOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsConnectionOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdOperationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'connectionOperation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'error', 'status'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsConnectionOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'connectionOperation-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          'connectionOperation-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsConnectionOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsConnectionOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalConnectionsExternalConnectionIdSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'baseType', 'properties'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalConnectionsExternalConnectionIdSchema: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'externalConnection-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalConnectionsExternalConnectionIdSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'externalConnection-id': Schema.String,
          body: MicrosoftGraphExternalConnectorsSchemaSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExternalConnectorsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
