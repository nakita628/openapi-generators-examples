import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegistryCredentialRegistrySchema, RegistryCredentialSchema } from '../components'

const t = initTRPC.create()

export const registrycredentialsRouter = t.router({
  getRegistrycredentials: t.procedure
    .input(
      z.object({
        name: z.array(z.string()).exactOptional(),
        username: z.array(z.string()).exactOptional(),
        type: z.array(RegistryCredentialRegistrySchema).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z.array(z.string()).exactOptional(),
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
    .output(z.array(RegistryCredentialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistrycredentials: t.procedure
    .input(
      z.object({
        registry: RegistryCredentialRegistrySchema,
        name: z.string(),
        username: z.string(),
        authToken: z.string(),
        ownerId: z.string(),
      }),
    )
    .output(RegistryCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrycredentialsRegistryCredentialId: t.procedure
    .input(z.object({ registryCredentialId: z.string() }))
    .output(RegistryCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistrycredentialsRegistryCredentialId: t.procedure
    .input(z.object({ registryCredentialId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegistrycredentialsRegistryCredentialId: t.procedure
    .input(
      z.object({
        registryCredentialId: z.string(),
        registry: RegistryCredentialRegistrySchema,
        name: z.string(),
        username: z.string(),
        authToken: z.string(),
      }),
    )
    .output(RegistryCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
