import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const actionRouter = t.router({
  getActionActionId: t.procedure
    .input(v.object({ actionId: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            'your-properties': v.pipe(
              v.string(),
              v.description('The data returned by the action'),
              v.metadata({ examples: ['The data returned by the action'] }),
            ),
          }),
        ),
        v.description('The data returned by the action'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTrigger: t.procedure
    .input(
      v.object({
        action_name: v.pipe(v.string(), v.description('The name of the action to trigger.')),
        input: v.optional(
          v.pipe(
            v.object({}),
            v.description("The necessary input for your action's 'exec' function."),
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.pipe(
          v.partial(
            v.object({
              'your-properties': v.pipe(
                v.object({}),
                v.description('The data returned by the action'),
                v.metadata({ examples: ['The data returned by the action'] }),
              ),
            }),
          ),
          v.description(
            'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
          ),
        ),
        v.pipe(
          v.object({
            statusUrl: v.pipe(
              v.string(),
              v.description('URL to poll for the action result'),
              v.metadata({ examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('Unique identifier for the asynchronous action'),
              v.metadata({ examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'] }),
            ),
          }),
          v.description(
            'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
          ),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
