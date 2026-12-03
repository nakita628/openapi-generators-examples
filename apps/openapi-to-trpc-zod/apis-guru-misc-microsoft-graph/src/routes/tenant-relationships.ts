import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(z.enum(['delegatedAdminCustomers', 'delegatedAdminRelationships']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'delegatedAdminCustomers', 'delegatedAdminRelationships']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
              'displayName',
              'displayName desc',
              'tenantId',
              'tenantId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'tenantId', 'serviceManagementDetails']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'serviceManagementDetails']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(
      z.object({
        'delegatedAdminCustomer-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'tenantId', 'serviceManagementDetails']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'serviceManagementDetails']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminCustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(z.object({ 'delegatedAdminCustomer-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(
      z.object({
        'delegatedAdminCustomer-id': z.string(),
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
        z.object({
          'delegatedAdminCustomer-id': z.string(),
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
                'serviceManagementUrl',
                'serviceManagementUrl desc',
                'serviceName',
                'serviceName desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'serviceManagementUrl', 'serviceName']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails:
    t.procedure
      .input(
        z.object({
          'delegatedAdminCustomer-id': z.string(),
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
        z.object({
          'delegatedAdminCustomer-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminCustomer-id': z.string(),
          'delegatedAdminServiceManagementDetail-id': z.string(),
          $select: z
            .array(z.enum(['id', 'serviceManagementUrl', 'serviceName']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminCustomer-id': z.string(),
          'delegatedAdminServiceManagementDetail-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminCustomer-id': z.string(),
          'delegatedAdminServiceManagementDetail-id': z.string(),
          body: MicrosoftGraphDelegatedAdminServiceManagementDetailSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationships: t.procedure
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'accessAssignments', 'operations', 'requests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'accessAssignments', 'operations', 'requests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(z.object({ 'delegatedAdminRelationship-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(
      z.object({
        'delegatedAdminRelationship-id': z.string(),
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
        z.object({
          'delegatedAdminRelationship-id': z.string(),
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'accessContainer',
                'accessDetails',
                'createdDateTime',
                'lastModifiedDateTime',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignments:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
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
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          'delegatedAdminAccessAssignment-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'accessContainer',
                'accessDetails',
                'createdDateTime',
                'lastModifiedDateTime',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          'delegatedAdminAccessAssignment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          'delegatedAdminAccessAssignment-id': z.string(),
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
        z.object({
          'delegatedAdminRelationship-id': z.string(),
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'data',
                'lastModifiedDateTime',
                'operationType',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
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
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          'delegatedAdminRelationshipOperation-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'data',
                'lastModifiedDateTime',
                'operationType',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          'delegatedAdminRelationshipOperation-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          'delegatedAdminRelationshipOperation-id': z.string(),
          body: MicrosoftGraphDelegatedAdminRelationshipOperationSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests: t.procedure
    .input(
      z.object({
        'delegatedAdminRelationship-id': z.string(),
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
              'action',
              'action desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'status',
              'status desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'action', 'createdDateTime', 'lastModifiedDateTime', 'status']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminRelationshipRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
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
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          'delegatedAdminRelationshipRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'action', 'createdDateTime', 'lastModifiedDateTime', 'status']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          'delegatedAdminRelationshipRequest-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        z.object({
          'delegatedAdminRelationship-id': z.string(),
          'delegatedAdminRelationshipRequest-id': z.string(),
          body: MicrosoftGraphDelegatedAdminRelationshipRequestSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
