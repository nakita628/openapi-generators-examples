import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecretsSchema } from '../components'

const t = initTRPC.create()

export const secretRouter = t.router({
  getSecret: t.procedure
    .output(
      z.object({
        action: z.literal('getAllSecrets').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecret: t.procedure
    .input(SecretsSchema)
    .output(
      z.object({
        action: z.literal('addSecret').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecret: t.procedure
    .input(SecretsSchema)
    .output(
      z.object({
        action: z.literal('updateSecret').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        action: z.literal('getSecret').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        action: z.literal('deleteSecret').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
