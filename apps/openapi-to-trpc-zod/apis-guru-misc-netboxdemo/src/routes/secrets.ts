import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecretRoleSchema, SecretSchema, WritableSecretSchema } from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecretsGenerateRsaKeyPair: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSecretsGetSessionKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSecretsSecretRoles: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        q: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(SecretRoleSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecretsSecretRoles: t.procedure
    .input(SecretRoleSchema)
    .output(SecretRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsSecretRolesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SecretRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretsSecretRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        secret_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(SecretRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsSecretRolesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSecretsSecretRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        secret_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(SecretRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsSecrets: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(SecretSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecretsSecrets: t.procedure
    .input(WritableSecretSchema)
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsSecretsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretsSecretsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device: z.int(),
        hash: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().max(100).exactOptional(),
        plaintext: z.string().min(1),
        role: z.int(),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsSecretsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSecretsSecretsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device: z.int(),
        hash: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().max(100).exactOptional(),
        plaintext: z.string().min(1),
        role: z.int(),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
