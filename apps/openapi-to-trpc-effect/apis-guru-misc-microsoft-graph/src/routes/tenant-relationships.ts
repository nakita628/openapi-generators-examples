import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphDelegatedAdminAccessAssignmentCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminAccessAssignmentSchema,
  MicrosoftGraphDelegatedAdminCustomerCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminCustomerSchema,
  MicrosoftGraphDelegatedAdminRelationshipCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminRelationshipOperationCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminRelationshipOperationSchema,
  MicrosoftGraphDelegatedAdminRelationshipRequestCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminRelationshipRequestSchema,
  MicrosoftGraphDelegatedAdminRelationshipSchema,
  MicrosoftGraphDelegatedAdminServiceManagementDetailCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminServiceManagementDetailSchema,
  MicrosoftGraphTenantRelationshipSchema,
} from '../components'

const t = initTRPC.create()

export const tenantRelationshipsRouter = t.router({
  getTenantRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['delegatedAdminCustomers', 'delegatedAdminRelationships']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'delegatedAdminCustomers', 'delegatedAdminRelationships']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTenantRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationships: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTenantRelationshipSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTenantRelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomers: t.procedure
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
                'displayName',
                'displayName desc',
                'tenantId',
                'tenantId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'tenantId', 'serviceManagementDetails']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'serviceManagementDetails'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminCustomerCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminCustomers: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminCustomerSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminCustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomersCount: t.procedure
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
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'delegatedAdminCustomer-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'tenantId', 'serviceManagementDetails']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'serviceManagementDetails'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminCustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'delegatedAdminCustomer-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'delegatedAdminCustomer-id': Schema.String,
          body: MicrosoftGraphDelegatedAdminCustomerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminCustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminCustomer-id': Schema.String,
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
                  'serviceManagementUrl',
                  'serviceManagementUrl desc',
                  'serviceName',
                  'serviceName desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'serviceManagementUrl', 'serviceName'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphDelegatedAdminServiceManagementDetailCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminCustomer-id': Schema.String,
            body: MicrosoftGraphDelegatedAdminServiceManagementDetailSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminCustomer-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminCustomer-id': Schema.String,
            'delegatedAdminServiceManagementDetail-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'serviceManagementUrl', 'serviceName'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminCustomer-id': Schema.String,
            'delegatedAdminServiceManagementDetail-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminCustomer-id': Schema.String,
            'delegatedAdminServiceManagementDetail-id': Schema.String,
            body: MicrosoftGraphDelegatedAdminServiceManagementDetailSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationships: t.procedure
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
                'accessDetails',
                'accessDetails desc',
                'activatedDateTime',
                'activatedDateTime desc',
                'createdDateTime',
                'createdDateTime desc',
                'customer',
                'customer desc',
                'displayName',
                'displayName desc',
                'duration',
                'duration desc',
                'endDateTime',
                'endDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'accessDetails',
                'activatedDateTime',
                'createdDateTime',
                'customer',
                'displayName',
                'duration',
                'endDateTime',
                'lastModifiedDateTime',
                'status',
                'accessAssignments',
                'operations',
                'requests',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'accessAssignments', 'operations', 'requests']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminRelationships: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminRelationshipsCount: t.procedure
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
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'delegatedAdminRelationship-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'accessDetails',
                'activatedDateTime',
                'createdDateTime',
                'customer',
                'displayName',
                'duration',
                'endDateTime',
                'lastModifiedDateTime',
                'status',
                'accessAssignments',
                'operations',
                'requests',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'accessAssignments', 'operations', 'requests']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'delegatedAdminRelationship-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'delegatedAdminRelationship-id': Schema.String,
          body: MicrosoftGraphDelegatedAdminRelationshipSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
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
                  'accessContainer',
                  'accessContainer desc',
                  'accessDetails',
                  'accessDetails desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'status',
                  'status desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'accessContainer',
                  'accessDetails',
                  'createdDateTime',
                  'lastModifiedDateTime',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphDelegatedAdminAccessAssignmentCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            body: MicrosoftGraphDelegatedAdminAccessAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminAccessAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            'delegatedAdminAccessAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'accessContainer',
                  'accessDetails',
                  'createdDateTime',
                  'lastModifiedDateTime',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminAccessAssignmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            'delegatedAdminAccessAssignment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            'delegatedAdminAccessAssignment-id': Schema.String,
            body: MicrosoftGraphDelegatedAdminAccessAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminAccessAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'data',
                  'data desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'operationType',
                  'operationType desc',
                  'status',
                  'status desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'data',
                  'lastModifiedDateTime',
                  'operationType',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphDelegatedAdminRelationshipOperationCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            body: MicrosoftGraphDelegatedAdminRelationshipOperationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipOperationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            'delegatedAdminRelationshipOperation-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'data',
                  'lastModifiedDateTime',
                  'operationType',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipOperationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            'delegatedAdminRelationshipOperation-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            'delegatedAdminRelationshipOperation-id': Schema.String,
            body: MicrosoftGraphDelegatedAdminRelationshipOperationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipOperationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'delegatedAdminRelationship-id': Schema.String,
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
                'action',
                'action desc',
                'createdDateTime',
                'createdDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'action',
                'createdDateTime',
                'lastModifiedDateTime',
                'status',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphDelegatedAdminRelationshipRequestCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            body: MicrosoftGraphDelegatedAdminRelationshipRequestSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipRequestSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            'delegatedAdminRelationshipRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'action',
                  'createdDateTime',
                  'lastModifiedDateTime',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipRequestSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            'delegatedAdminRelationshipRequest-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'delegatedAdminRelationship-id': Schema.String,
            'delegatedAdminRelationshipRequest-id': Schema.String,
            body: MicrosoftGraphDelegatedAdminRelationshipRequestSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedAdminRelationshipRequestSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
