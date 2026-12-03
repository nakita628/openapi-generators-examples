import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EndpointgroupsEndpointGroupCreatePayloadSchema,
  EndpointgroupsEndpointGroupResponseSchema,
  PortainerEndpointGroupSchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerUserAccessPoliciesSchema,
} from '../components'

const t = initTRPC.create()

export const endpointGroupsRouter = t.router({
  getEndpointGroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ size: Schema.optionalKey(Schema.Boolean) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EndpointgroupsEndpointGroupResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointGroups: t.procedure
    .input(Schema.toStandardSchemaV1(EndpointgroupsEndpointGroupCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerEndpointGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          size: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointgroupsEndpointGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          AssociatedEndpoints: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'List of environment(endpoint) identifiers that will be part of this group',
              jsonSchemaExamples: [[1, 3]],
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Environment(Endpoint) group description',
              jsonSchemaExamples: ['description'],
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Environment(Endpoint) group name',
              jsonSchemaExamples: ['my-environment-group'],
            }),
          ),
          TagIDs: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'List of tag identifiers associated to the environment(endpoint) group',
              jsonSchemaExamples: [[3, 4]],
            }),
          ),
          TeamAccessPolicies: Schema.optionalKey(PortainerTeamAccessPoliciesSchema),
          UserAccessPolicies: Schema.optionalKey(PortainerUserAccessPoliciesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerEndpointGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointGroupsIdEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          endpointId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointGroupsIdEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          endpointId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
