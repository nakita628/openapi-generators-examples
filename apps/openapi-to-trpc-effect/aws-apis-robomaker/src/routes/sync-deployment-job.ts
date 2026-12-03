import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SyncDeploymentJobResponseSchema } from '../components'

const t = initTRPC.create()

export const syncDeploymentJobRouter = t.router({
  postSyncDeploymentJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientRequestToken: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_\-=]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
          fleet: Schema.String.check(
            Schema.isPattern(/arn:.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({ description: 'The target fleet for the synchronization.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SyncDeploymentJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
