import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetGroupQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const getGroupQueryRouter = t.router({
  postGetGroupQuery: t.procedure
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(300),
            ),
            v.description("Don't use this parameter. Use <code>Group</code> instead."),
          ),
          Group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description('The name or the ARN of the resource group to query.'),
          ),
        }),
      ),
    )
    .output(GetGroupQueryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
