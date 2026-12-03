import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeviceMembershipCriteriaSchema,
  PoolMemberListResponseSchema,
  PoolMemberResponseSchema,
  ResourceCreateRequestSchema,
  ResourceFilterSchema,
  ResourceListResponseSchema,
  ResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(Schema.String),
          ip_stack: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResources: t.procedure
    .input(Schema.toStandardSchemaV1(ResourceCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          resource: Schema.Struct({
            address: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
                jsonSchemaExamples: ['10.0.0.10'],
              }),
            ),
            address_description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Resource address description',
                jsonSchemaExamples: ['Production Database'],
              }),
            ),
            device_membership_criteria: Schema.optionalKey(DeviceMembershipCriteriaSchema),
            filters: Schema.optionalKey(
              Schema.Array(ResourceFilterSchema).annotate({
                description:
                  'Traffic filters restricting the protocols and ports the Resource exposes',
                jsonSchemaExamples: [[{ ports: ['5432'], protocol: 'tcp' }]],
              }),
            ),
            ip_stack: Schema.optionalKey(
              Schema.NullOr(Schema.Literals(['ipv4_only', 'ipv6_only', 'dual'])).annotate({
                description: 'IP stack type. Only supported for DNS resources.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Resource name',
                jsonSchemaExamples: ['Prod DB'],
              }),
            ),
            site_id: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                description:
                  'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
                jsonSchemaExamples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['cidr', 'ip', 'dns', 'internet', 'device_pool']).annotate({
                description:
                  'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
                jsonSchemaExamples: ['ip'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          resource: Schema.Struct({
            address: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
                jsonSchemaExamples: ['10.0.0.10'],
              }),
            ),
            address_description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Resource address description',
                jsonSchemaExamples: ['Production Database'],
              }),
            ),
            device_membership_criteria: Schema.optionalKey(DeviceMembershipCriteriaSchema),
            filters: Schema.optionalKey(
              Schema.Array(ResourceFilterSchema).annotate({
                description:
                  'Traffic filters restricting the protocols and ports the Resource exposes',
                jsonSchemaExamples: [[{ ports: ['5432'], protocol: 'tcp' }]],
              }),
            ),
            ip_stack: Schema.optionalKey(
              Schema.NullOr(Schema.Literals(['ipv4_only', 'ipv6_only', 'dual'])).annotate({
                description: 'IP stack type. Only supported for DNS resources.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Resource name',
                jsonSchemaExamples: ['Prod DB'],
              }),
            ),
            site_id: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                description:
                  'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
                jsonSchemaExamples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['cidr', 'ip', 'dns', 'internet', 'device_pool']).annotate({
                description:
                  'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
                jsonSchemaExamples: ['ip'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesResourceIdPoolMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolMemberListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourcesResourceIdPoolMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_id: Schema.String,
          pool_members: Schema.Array(
            Schema.Struct({
              device_id: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Client ID',
              }),
            }),
          ).annotate({
            jsonSchemaExamples: [
              [
                { device_id: '7cb89288-1fb3-433e-a522-2d087e45988d' },
                { device_id: 'cc9f561a-444d-4083-ab38-0abc6cf2314c' },
              ],
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesResourceIdPoolMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_id: Schema.String,
          pool_members: Schema.Struct({
            add: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({ description: 'Client ID' }),
              ).annotate({
                description: 'Client IDs to add to the pool',
                jsonSchemaExamples: [['7cb89288-1fb3-433e-a522-2d087e45988d']],
              }),
            ),
            remove: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({ description: 'Client ID' }),
              ).annotate({
                description: 'Client IDs to remove from the pool',
                jsonSchemaExamples: [['cc9f561a-444d-4083-ab38-0abc6cf2314c']],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
