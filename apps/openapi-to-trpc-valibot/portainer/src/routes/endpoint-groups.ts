import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ size: v.boolean() })))
    .output(v.array(EndpointgroupsEndpointGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointGroups: t.procedure
    .input(EndpointgroupsEndpointGroupCreatePayloadSchema)
    .output(PortainerEndpointGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), size: v.optional(v.boolean()) }))
    .output(EndpointgroupsEndpointGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        AssociatedEndpoints: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'List of environment(endpoint) identifiers that will be part of this group',
            ),
            v.metadata({ examples: [[1, 3]] }),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.string(),
            v.description('Environment(Endpoint) group description'),
            v.metadata({ examples: ['description'] }),
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.string(),
            v.description('Environment(Endpoint) group name'),
            v.metadata({ examples: ['my-environment-group'] }),
          ),
        ),
        TagIDs: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('List of tag identifiers associated to the environment(endpoint) group'),
            v.metadata({ examples: [[3, 4]] }),
          ),
        ),
        TeamAccessPolicies: v.optional(PortainerTeamAccessPoliciesSchema),
        UserAccessPolicies: v.optional(PortainerUserAccessPoliciesSchema),
      }),
    )
    .output(PortainerEndpointGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointGroupsIdEndpointsEndpointId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        endpointId: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointGroupsIdEndpointsEndpointId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        endpointId: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
