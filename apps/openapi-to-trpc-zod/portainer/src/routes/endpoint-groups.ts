import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ size: z.boolean().exactOptional() }))
    .output(z.array(EndpointgroupsEndpointGroupResponseSchema))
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
    .input(z.object({ id: z.int(), size: z.boolean().exactOptional() }))
    .output(EndpointgroupsEndpointGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        AssociatedEndpoints: z
          .array(z.int())
          .meta({
            description:
              'List of environment(endpoint) identifiers that will be part of this group',
            examples: [[1, 3]],
          })
          .exactOptional(),
        Description: z
          .string()
          .meta({
            description: 'Environment(Endpoint) group description',
            examples: ['description'],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description: 'Environment(Endpoint) group name',
            examples: ['my-environment-group'],
          })
          .exactOptional(),
        TagIDs: z
          .array(z.int())
          .meta({
            description: 'List of tag identifiers associated to the environment(endpoint) group',
            examples: [[3, 4]],
          })
          .exactOptional(),
        TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
        UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
      }),
    )
    .output(PortainerEndpointGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEndpointGroupsIdEndpointsEndpointId: t.procedure
    .input(z.object({ id: z.int(), endpointId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointGroupsIdEndpointsEndpointId: t.procedure
    .input(z.object({ id: z.int(), endpointId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
