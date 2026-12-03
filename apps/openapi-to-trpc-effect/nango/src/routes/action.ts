import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const actionRouter = t.router({
  getActionActionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'your-properties': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The data returned by the action',
              jsonSchemaExamples: ['The data returned by the action'],
            }),
          ),
        }).annotate({ description: 'The data returned by the action' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTrigger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_name: Schema.String.annotate({
            description: 'The name of the action to trigger.',
          }),
          input: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "The necessary input for your action's 'exec' function.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            'your-properties': Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'The data returned by the action',
                jsonSchemaExamples: ['The data returned by the action'],
              }),
            ),
          }).annotate({
            description:
              'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
          }),
          Schema.Struct({
            statusUrl: Schema.String.annotate({
              description: 'URL to poll for the action result',
              jsonSchemaExamples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'],
            }),
            id: Schema.String.annotate({
              description: 'Unique identifier for the asynchronous action',
              jsonSchemaExamples: ['35f461d4-e681-4957-ab14-c0ae1609431d'],
            }),
          }).annotate({
            description:
              'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
