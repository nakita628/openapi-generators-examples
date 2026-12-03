import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGroupConfigurationOutputSchema } from '../components'

const t = initTRPC.create()

export const getGroupConfigurationRouter = t.router({
  postGetGroupConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Group: Schema.optionalKey(
            Schema.String.check(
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
                'The name or the ARN of the resource group for which you want to retrive the service configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGroupConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
