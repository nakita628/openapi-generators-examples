import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRelatedItemsOutputSchema } from '../components'

const t = initTRPC.create()

export const listRelatedItemsRouter = t.router({
  postListRelatedItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          incidentRecordArn: Schema.String.check(
            Schema.isPattern(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRelatedItemsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
