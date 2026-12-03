import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContextCreatedSchema,
  ContextListSchema,
  ContextProjectRestrictionsListSchema,
  ContextSchema,
  DeleteContextResponseSchema,
  DeleteEnvVarSchema,
  EnvVarListSchema,
  RestrictionCreatedSchema,
  RestrictionDeletedSchema,
  UpdateEnvVarSchema,
} from '../components'

const t = initTRPC.create()

export const contextRouter = t.router({
  getContext: t.procedure
    .input(
      z.object({
        'owner-id': z.uuid().exactOptional(),
        'owner-slug': z.string().exactOptional(),
        'owner-type': z.enum(['account', 'organization']).exactOptional(),
        'page-token': z.string().exactOptional(),
      }),
    )
    .output(ContextListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContext: t.procedure
    .input(ContextCreatedSchema)
    .output(
      z.strictObject({
        id: z.uuid().meta({ description: 'The unique ID of the context.' }),
        name: z.string().meta({ description: 'The user-defined name of the context.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time the context was created.',
            examples: ['2015-09-21T17:29:21.042Z'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContextContextId: t.procedure
    .input(z.object({ context_id: z.uuid() }))
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContextContextId: t.procedure
    .input(z.object({ context_id: z.uuid() }))
    .output(DeleteContextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContextContextIdEnvironmentVariable: t.procedure
    .input(z.object({ context_id: z.uuid(), 'page-token': z.string().exactOptional() }))
    .output(EnvVarListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContextContextIdEnvironmentVariableEnvVarName: t.procedure
    .input(
      z.object({
        context_id: z.uuid(),
        env_var_name: z.string(),
        value: z
          .string()
          .meta({
            description: 'The value of the environment variable',
            examples: ['some-secret-value'],
          }),
      }),
    )
    .output(UpdateEnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContextContextIdEnvironmentVariableEnvVarName: t.procedure
    .input(z.object({ context_id: z.uuid(), env_var_name: z.string() }))
    .output(DeleteEnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContextContextIdRestrictions: t.procedure
    .input(z.object({ context_id: z.uuid() }))
    .output(ContextProjectRestrictionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContextContextIdRestrictions: t.procedure
    .input(
      z.object({
        context_id: z.uuid(),
        restriction_type: z
          .enum(['project', 'expression', 'group'])
          .meta({ description: 'Type of the restriction.' })
          .exactOptional(),
        restriction_value: z
          .string()
          .meta({
            description:
              'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
          })
          .exactOptional(),
      }),
    )
    .output(RestrictionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContextContextIdRestrictionsRestrictionId: t.procedure
    .input(z.object({ context_id: z.uuid(), restriction_id: z.string() }))
    .output(RestrictionDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
