import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CidrBlockAndDescriptionSchema,
  EnvironmentPOSTInputSchema,
  EnvironmentSchema,
  EnvironmentWithCursorSchema,
  NetworkIsolationEnabledSchema,
  ProtectedStatusSchema,
} from '../components'

const t = initTRPC.create()

export const environmentsRouter = t.router({
  getEnvironments: t.procedure
    .input(
      z.object({
        name: z.array(z.string()).exactOptional(),
        projectId: z.array(z.string()),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z.array(z.string()).exactOptional(),
        environmentId: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(EnvironmentWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironments: t.procedure
    .input(EnvironmentPOSTInputSchema)
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentsEnvironmentId: t.procedure
    .input(z.object({ environmentId: z.string() }))
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentId: t.procedure
    .input(z.object({ environmentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEnvironmentsEnvironmentId: t.procedure
    .input(
      z.object({
        environmentId: z.string(),
        name: z.string().exactOptional(),
        networkIsolationEnabled: NetworkIsolationEnabledSchema.exactOptional(),
        protectedStatus: ProtectedStatusSchema.exactOptional(),
        ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironmentsEnvironmentIdResources: t.procedure
    .input(
      z.object({
        environmentId: z.string(),
        resourceIds: z.array(
          z
            .string()
            .meta({
              description:
                'The ID of an env group, a service, a Postgres database, or a Redis instance',
            }),
        ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentIdResources: t.procedure
    .input(
      z.object({
        environmentId: z.string(),
        resourceIds: z.array(
          z
            .string()
            .meta({
              description:
                'The ID of an env group, a service, a Postgres database, or a Redis instance',
            }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
