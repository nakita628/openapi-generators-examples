import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const serviceDependenciesRouter = t.router({
  postServiceDependenciesAssociate: t.procedure
    .input(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the dependent service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the supporting service.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of all service dependencies to be created.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the technical service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the technical service.',
                })
                .exactOptional(),
              id: z.string().exactOptional(),
              type: z.string().exactOptional(),
            }),
          )
          .meta({ description: "List of all the technical service's dependencies" })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDependenciesBusinessServicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the Business Service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the Business Service.',
                })
                .exactOptional(),
              id: z.string().exactOptional(),
              type: z.string().exactOptional(),
            }),
          )
          .meta({ description: "List of all the Business Service's dependencies." })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceDependenciesDisassociate: t.procedure
    .input(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the dependent service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the supporting service.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of all service dependencies to be deleted.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the technical service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the technical service.',
                })
                .exactOptional(),
              id: z.string().exactOptional(),
              type: z.string().exactOptional(),
            }),
          )
          .meta({ description: "List of all the technical service's dependencies" })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDependenciesTechnicalServicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the technical service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the technical service.',
                })
                .exactOptional(),
              id: z.string().exactOptional(),
              type: z.string().exactOptional(),
            }),
          )
          .meta({ description: "List of all the technical service's dependencies" })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
