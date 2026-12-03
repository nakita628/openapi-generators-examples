import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const actionRouter = t.router({
  getActionActionId: t.procedure
    .input(z.object({ actionId: z.string() }))
    .output(
      z
        .object({
          'your-properties': z
            .string()
            .meta({
              description: 'The data returned by the action',
              examples: ['The data returned by the action'],
            })
            .exactOptional(),
        })
        .meta({ description: 'The data returned by the action' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTrigger: t.procedure
    .input(
      z.object({
        action_name: z.string().meta({ description: 'The name of the action to trigger.' }),
        input: z
          .object({})
          .meta({ description: "The necessary input for your action's 'exec' function." })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z
          .object({
            'your-properties': z
              .object({})
              .meta({
                description: 'The data returned by the action',
                examples: ['The data returned by the action'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
          }),
        z
          .object({
            statusUrl: z
              .string()
              .meta({
                description: 'URL to poll for the action result',
                examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'],
              }),
            id: z
              .string()
              .meta({
                description: 'Unique identifier for the asynchronous action',
                examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'],
              }),
          })
          .meta({
            description:
              'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
          }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
