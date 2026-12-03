import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationSchema, TemplateSchema, ZoneSchema } from '../components'

const t = initTRPC.create()

export const templateRouter = t.router({
  getTemplateId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplateId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Template name' }).exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Template Description' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'target-zone': ZoneSchema.meta({ description: 'Target Zone name' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplateId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplate: t.procedure
    .input(
      z.object({
        visibility: z.enum(['private', 'public']).exactOptional(),
        family: z.string().exactOptional(),
      }),
    )
    .output(z.object({ templates: z.array(TemplateSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplate: t.procedure
    .input(
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Template with support for Application Consistent Snapshots' })
          .exactOptional(),
        maintainer: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template maintainer' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Template description' })
          .exactOptional(),
        'ssh-key-enabled': z.boolean().meta({ description: 'Enable SSH key-based login' }),
        name: z.string().min(1).max(255).meta({ description: 'Template name' }),
        'default-user': z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template default user' })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Template size' })
          .exactOptional(),
        'password-enabled': z.boolean().meta({ description: 'Enable password-based login' }),
        build: z.string().min(1).max(255).meta({ description: 'Template build' }).exactOptional(),
        checksum: z.string().min(1).meta({ description: 'Template MD5 checksum' }),
        'boot-mode': z
          .enum(['legacy', 'uefi'])
          .meta({ description: 'Boot mode (default: legacy)' })
          .exactOptional(),
        url: z.string().min(1).meta({ description: 'Template source URL' }),
        version: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template version' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
