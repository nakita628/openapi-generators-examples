import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigureLogsResponseSchema,
  CreatePackagingGroupResponseSchema,
  DeletePackagingGroupResponseSchema,
  DescribePackagingGroupResponseSchema,
  ListPackagingGroupsResponseSchema,
  StringSchema,
  UpdatePackagingGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const packagingGroupsRouter = t.router({
  putPackagingGroupsIdConfigureLogs: t.procedure
    .input(
      v.object({
        id: v.string(),
        egressAccessLogs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LogGroupName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Customize the log group name.')),
                ]),
              }),
            ),
            v.description('Configure egress access logging.'),
          ),
        ),
      }),
    )
    .output(ConfigureLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagingGroups: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListPackagingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagingGroups: t.procedure
    .input(
      v.object({
        authorization: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CdnIdentifierSecret: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
                    ),
                  ),
                ]),
                SecretsRoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('CDN Authorization credentials'),
          ),
        ),
        egressAccessLogs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LogGroupName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Customize the log group name.')),
                ]),
              }),
            ),
            v.description('Configure egress access logging.'),
          ),
        ),
        id: v.pipe(v.string(), v.description('The ID of the PackagingGroup.')),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('A collection of tags associated with a resource'),
          ),
        ),
      }),
    )
    .output(CreatePackagingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagingGroupsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DescribePackagingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPackagingGroupsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        authorization: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CdnIdentifierSecret: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
                    ),
                  ),
                ]),
                SecretsRoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('CDN Authorization credentials'),
          ),
        ),
      }),
    )
    .output(UpdatePackagingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagingGroupsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeletePackagingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
