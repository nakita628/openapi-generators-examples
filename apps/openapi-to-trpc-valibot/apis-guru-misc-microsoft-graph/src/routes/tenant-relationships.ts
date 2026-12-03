import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['delegatedAdminCustomers', 'delegatedAdminRelationships'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'delegatedAdminCustomers', 'delegatedAdminRelationships'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphTenantRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationships: t.procedure
    .input(MicrosoftGraphTenantRelationshipSchema)
    .output(MicrosoftGraphTenantRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomers: t.procedure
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
                'displayName',
                'displayName desc',
                'tenantId',
                'tenantId desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'displayName', 'tenantId', 'serviceManagementDetails'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'serviceManagementDetails'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphDelegatedAdminCustomerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminCustomers: t.procedure
    .input(MicrosoftGraphDelegatedAdminCustomerSchema)
    .output(MicrosoftGraphDelegatedAdminCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomersCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(
      v.object({
        'delegatedAdminCustomer-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'tenantId', 'serviceManagementDetails'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'serviceManagementDetails'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminCustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(v.object({ 'delegatedAdminCustomer-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(
      v.object({
        'delegatedAdminCustomer-id': v.string(),
        body: MicrosoftGraphDelegatedAdminCustomerSchema,
      }),
    )
    .output(MicrosoftGraphDelegatedAdminCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails:
    t.procedure
      .input(
        v.object({
          'delegatedAdminCustomer-id': v.string(),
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
                  'serviceManagementUrl',
                  'serviceManagementUrl desc',
                  'serviceName',
                  'serviceName desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'serviceManagementUrl', 'serviceName'])),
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
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails:
    t.procedure
      .input(
        v.object({
          'delegatedAdminCustomer-id': v.string(),
          body: MicrosoftGraphDelegatedAdminServiceManagementDetailSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsCount:
    t.procedure
      .input(
        v.object({
          'delegatedAdminCustomer-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminCustomer-id': v.string(),
          'delegatedAdminServiceManagementDetail-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'serviceManagementUrl', 'serviceName'])),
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
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminCustomer-id': v.string(),
          'delegatedAdminServiceManagementDetail-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminCustomer-id': v.string(),
          'delegatedAdminServiceManagementDetail-id': v.string(),
          body: MicrosoftGraphDelegatedAdminServiceManagementDetailSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationships: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'accessAssignments', 'operations', 'requests'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphDelegatedAdminRelationshipCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminRelationships: t.procedure
    .input(MicrosoftGraphDelegatedAdminRelationshipSchema)
    .output(MicrosoftGraphDelegatedAdminRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminRelationshipsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'accessAssignments', 'operations', 'requests'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(v.object({ 'delegatedAdminRelationship-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        body: MicrosoftGraphDelegatedAdminRelationshipSchema,
      }),
    )
    .output(MicrosoftGraphDelegatedAdminRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignments:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'accessContainer',
                  'accessDetails',
                  'createdDateTime',
                  'lastModifiedDateTime',
                  'status',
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
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignments:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          body: MicrosoftGraphDelegatedAdminAccessAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsCount:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          'delegatedAdminAccessAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'accessContainer',
                  'accessDetails',
                  'createdDateTime',
                  'lastModifiedDateTime',
                  'status',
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
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          'delegatedAdminAccessAssignment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          'delegatedAdminAccessAssignment-id': v.string(),
          body: MicrosoftGraphDelegatedAdminAccessAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'data',
                  'lastModifiedDateTime',
                  'operationType',
                  'status',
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
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          body: MicrosoftGraphDelegatedAdminRelationshipOperationSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsCount:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          'delegatedAdminRelationshipOperation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'data',
                  'lastModifiedDateTime',
                  'operationType',
                  'status',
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
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          'delegatedAdminRelationshipOperation-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          'delegatedAdminRelationshipOperation-id': v.string(),
          body: MicrosoftGraphDelegatedAdminRelationshipOperationSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests: t.procedure
    .input(
      v.object({
        'delegatedAdminRelationship-id': v.string(),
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
                'action',
                'action desc',
                'createdDateTime',
                'createdDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'status',
                'status desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'action', 'createdDateTime', 'lastModifiedDateTime', 'status']),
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
    .output(MicrosoftGraphDelegatedAdminRelationshipRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          body: MicrosoftGraphDelegatedAdminRelationshipRequestSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsCount:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          'delegatedAdminRelationshipRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist(['id', 'action', 'createdDateTime', 'lastModifiedDateTime', 'status']),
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
      .output(MicrosoftGraphDelegatedAdminRelationshipRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          'delegatedAdminRelationshipRequest-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        v.object({
          'delegatedAdminRelationship-id': v.string(),
          'delegatedAdminRelationshipRequest-id': v.string(),
          body: MicrosoftGraphDelegatedAdminRelationshipRequestSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
