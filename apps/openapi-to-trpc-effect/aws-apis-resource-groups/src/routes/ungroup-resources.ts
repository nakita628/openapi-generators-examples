import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceArnSchema, UngroupResourcesOutputSchema } from '../components'

const t = initTRPC.create()

export const ungroupResourcesRouter = t.router({
  postUngroupResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Group: Schema.String.check(
            Schema.isPattern(
              /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ).annotate({
            description:
              'The name or the ARN of the resource group from which to remove the resources.',
          }),
          ResourceArns: Schema.Array(ResourceArnSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({ description: 'The ARNs of the resources to be removed from the group.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UngroupResourcesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
