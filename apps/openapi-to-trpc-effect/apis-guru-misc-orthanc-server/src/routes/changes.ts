import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const changesRouter = t.router({
  getChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number),
          since: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Changes: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({ description: 'The individual changes' }),
          ),
          Done: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the last reported change is the last of the full history',
            }),
          ),
          Last: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
            }),
          ),
        }).annotate({
          description: 'The list of changes',
          jsonSchemaExamples: [
            {
              Changes: [
                {
                  ChangeType: 'NewInstance',
                  Date: '20180414T091510',
                  ID: '055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
                  Path: '/instances/055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
                  ResourceType: 'Instance',
                  Seq: 1,
                },
                {
                  ChangeType: 'NewSeries',
                  Date: '20180414T091510',
                  ID: '318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
                  Path: '/series/318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
                  ResourceType: 'Series',
                  Seq: 2,
                },
              ],
              Done: false,
              Last: 2,
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChanges: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
