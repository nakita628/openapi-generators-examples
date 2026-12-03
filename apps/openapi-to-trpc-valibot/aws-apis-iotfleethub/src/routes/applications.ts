import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateApplicationResponseSchema,
  DeleteApplicationResponseSchema,
  DescribeApplicationResponseSchema,
  ListApplicationsResponseSchema,
  TagValueSchema,
  UpdateApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplications: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        }),
      ),
    )
    .output(ListApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(
      v.object({
        applicationName: v.pipe(
          v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the web application.'),
        ),
        applicationDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('An optional description of the web application.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.regex(/^arn:[!-~]+$/), v.minCodePoints(1), v.maxCodePoints(1600)),
          v.description(
            '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A set of key/value pairs that you can use to manage the web application resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationId: t.procedure
    .input(
      v.object({
        applicationId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(DescribeApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationId: t.procedure
    .input(
      v.object({
        applicationId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
      }),
    )
    .output(DeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationId: t.procedure
    .input(
      v.object({
        applicationId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        applicationName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('The name of the web application.'),
          ),
        ),
        applicationDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('An optional description of the web application.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
      }),
    )
    .output(UpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
