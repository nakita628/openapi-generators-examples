import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogGroupNameSchema, RoleArnSchema } from '../components'

const t = initTRPC.create()

export const ActionActivateTypeRouter = t.router({
  getActionActivateType: t.procedure
    .input(
      v.object({
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        PublicTypeArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        PublisherId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[0-9a-zA-Z]{12,40}/),
            v.minCodePoints(1),
            v.maxCodePoints(40),
          ),
        ),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        TypeNameAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        AutoUpdate: v.optional(v.boolean()),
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
        VersionBump: v.optional(v.picklist(['MAJOR', 'MINOR'])),
        MajorVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100000)),
        ),
        Action: v.literal('ActivateType'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionActivateType: t.procedure
    .input(v.object({ Action: v.literal('ActivateType'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
