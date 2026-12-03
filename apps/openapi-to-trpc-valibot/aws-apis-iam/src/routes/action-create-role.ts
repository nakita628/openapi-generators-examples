import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateRoleRouter = t.router({
  getActionCreateRole: t.procedure
    .input(
      v.object({
        Path: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
            v.minCodePoints(1),
            v.maxCodePoints(512),
          ),
        ),
        RoleName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        AssumeRolePolicyDocument: v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(131072),
        ),
        Description: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
            v.maxCodePoints(1000),
          ),
        ),
        MaxSessionDuration: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(3600), v.maxValue(43200)),
        ),
        PermissionsBoundary: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
            ),
          ),
        ),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.maxLength(50))),
        Action: v.literal('CreateRole'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateRole: t.procedure
    .input(v.object({ Action: v.literal('CreateRole'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
