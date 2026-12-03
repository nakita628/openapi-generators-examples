import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ChangeSchema, StartChangeSetResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const StartChangeSetRouter = t.router({
  postStartChangeSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Catalog: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          }),
          ChangeSet: Schema.Array(ChangeSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(20))
            .annotate({ description: 'Array of <code>change</code> object.' }),
          ChangeSetName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\s+=.:@-]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
            }),
          ),
          ClientRequestToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[!-~]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'A unique token to identify the request to ensure idempotency.',
            }),
          ),
          ChangeSetTags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(200))
              .annotate({
                description:
                  'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartChangeSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
