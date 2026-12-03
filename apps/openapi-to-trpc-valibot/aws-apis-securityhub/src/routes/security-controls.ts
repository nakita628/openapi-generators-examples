import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchGetSecurityControlsResponseSchema,
  ListSecurityControlDefinitionsResponseSchema,
  NonEmptyStringSchema,
} from '../components'

const t = initTRPC.create()

export const securityControlsRouter = t.router({
  postSecurityControlsBatchGet: t.procedure
    .input(
      v.object({
        SecurityControlIds: v.pipe(
          v.array(NonEmptyStringSchema),
          v.description(
            ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
          ),
        ),
      }),
    )
    .output(BatchGetSecurityControlsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityControlsDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          StandardsArn: v.pipe(v.string(), v.regex(/.*\S.*/)),
          NextToken: v.string(),
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        }),
      ),
    )
    .output(ListSecurityControlDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
