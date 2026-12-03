import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SecretsSchema } from '../components'

const t = initTRPC.create()

export const secretRouter = t.router({
  getSecret: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getAllSecrets'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecret: t.procedure
    .input(SecretsSchema)
    .output(
      v.object({
        action: v.pipe(v.literal('addSecret'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecret: t.procedure
    .input(SecretsSchema)
    .output(
      v.object({
        action: v.pipe(v.literal('updateSecret'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(
      v.object({
        action: v.pipe(v.literal('getSecret'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(
      v.object({
        action: v.pipe(v.literal('deleteSecret'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
