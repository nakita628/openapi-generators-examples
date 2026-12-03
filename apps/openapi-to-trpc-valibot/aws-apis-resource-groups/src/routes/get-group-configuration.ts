import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetGroupConfigurationOutputSchema } from '../components'

const t = initTRPC.create()

export const getGroupConfigurationRouter = t.router({
  postGetGroupConfiguration: t.procedure
    .input(
      v.partial(
        v.object({
          Group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description(
              'The name or the ARN of the resource group for which you want to retrive the service configuration.',
            ),
          ),
        }),
      ),
    )
    .output(GetGroupConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
