import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  GetParameterHistoryResultSchema,
  PSParameterNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetParameterHistoryRouter = t.router({
  postXAmzTargetAmazonSSMGetParameterHistory: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Name: v.intersect([
          PSParameterNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the parameter for which you want to review history.'),
          ),
        ]),
        WithDecryption: v.optional(
          v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetParameterHistoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
