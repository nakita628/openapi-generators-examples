import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddUpdateEnvVarInputSchema,
  EnvGroupMetaSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupSchema,
  EnvVarSchema,
  SecretFileSchema,
} from '../components'

const t = initTRPC.create()

export const envGroupsRouter = t.router({
  getEnvGroups: t.procedure
    .input(
      z.object({
        name: z.array(z.string()).exactOptional(),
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
    .output(z.array(EnvGroupMetaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvGroups: t.procedure
    .input(EnvGroupPOSTInputSchema)
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvGroupsEnvGroupId: t.procedure
    .input(z.object({ envGroupId: z.string() }))
    .output(EnvGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupId: t.procedure
    .input(z.object({ envGroupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEnvGroupsEnvGroupId: t.procedure
    .input(z.object({ envGroupId: z.string(), name: z.string() }))
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvGroupsEnvGroupIdServicesServiceId: t.procedure
    .input(z.object({ envGroupId: z.string(), serviceId: z.string() }))
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupIdServicesServiceId: t.procedure
    .input(z.object({ envGroupId: z.string(), serviceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvGroupsEnvGroupIdEnvVarsEnvVarKey: t.procedure
    .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
    .output(EnvVarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnvGroupsEnvGroupIdEnvVarsEnvVarKey: t.procedure
    .input(
      z.object({ envGroupId: z.string(), envVarKey: z.string(), body: AddUpdateEnvVarInputSchema }),
    )
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKey: t.procedure
    .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvGroupsEnvGroupIdSecretFilesEnvVarKey: t.procedure
    .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
    .output(SecretFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnvGroupsEnvGroupIdSecretFilesEnvVarKey: t.procedure
    .input(
      z.object({
        envGroupId: z.string(),
        envVarKey: z.string(),
        content: z.string().exactOptional(),
      }),
    )
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKey: t.procedure
    .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
