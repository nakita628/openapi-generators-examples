import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateAppInstanceUserResponseSchema,
  DescribeAppInstanceUserResponseSchema,
  TagSchema,
  UpdateAppInstanceUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const appInstanceUsersRouter = t.router({
  postAppInstanceUsers: t.procedure
    .input(
      v.object({
        AppInstanceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
            ),
            v.minCodePoints(5),
            v.maxCodePoints(1600),
          ),
          v.description('The ARN of the <code>AppInstance</code> request.'),
        ),
        AppInstanceUserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The user ID of the <code>AppInstance</code>.'),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description("The user's name."),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description("The request's metadata. Limited to a 1KB string in UTF-8."),
          ),
        ),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The token assigned to the user requesting an <code>AppInstance</code>.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('Tags assigned to the <code>AppInstanceUser</code>.'),
          ),
        ),
      }),
    )
    .output(CreateAppInstanceUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstanceUsersAppInstanceUserArn: t.procedure
    .input(
      v.object({
        appInstanceUserArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeAppInstanceUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstanceUsersAppInstanceUserArn: t.procedure
    .input(
      v.object({
        appInstanceUserArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the <code>AppInstanceUser</code>.'),
        ),
        Metadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('The metadata of the <code>AppInstanceUser</code>.'),
          ),
        ),
      }),
    )
    .output(UpdateAppInstanceUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstanceUsersAppInstanceUserArn: t.procedure
    .input(
      v.object({
        appInstanceUserArn: v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
