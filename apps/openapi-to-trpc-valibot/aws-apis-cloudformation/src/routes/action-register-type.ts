import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogGroupNameSchema, RoleArnSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterTypeRouter = t.router({
  getActionRegisterType: t.procedure
    .input(
      v.object({
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
          v.minCodePoints(10),
          v.maxCodePoints(204),
        ),
        SchemaHandlerPackage: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
        LoggingConfig: v.optional(
          v.pipe(
            v.object({
              LogRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
                  ),
                ),
              ]),
              LogGroupName: v.intersect([
                LogGroupNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
                  ),
                ),
              ]),
            }),
            v.description('Contains logging configuration information for an extension.'),
          ),
        ),
        ExecutionRoleArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/arn:.+:iam::[0-9]{12}:role\/.+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('RegisterType'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterType: t.procedure
    .input(v.object({ Action: v.literal('RegisterType'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
